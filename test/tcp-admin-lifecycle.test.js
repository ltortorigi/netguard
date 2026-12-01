import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('approved TCP service lifecycle, outage recovery and audit history', {timeout: 15000}, async () => {
  const host = '127.0.0.1';
  const password = randomBytes(24).toString('hex');
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'netguard-lifecycle-'));
  const dataFile = path.join(directory, 'records.json');
  let listener;
  let child;
  let base;
  let session;

  async function startListener(port = 0) {
    listener = net.createServer(socket => socket.end());
    listener.listen(port, host);
    await once(listener, 'listening');
    return listener.address().port;
  }

  async function stopListener() {
    if (!listener?.listening) return;
    await new Promise((resolve, reject) => {
      listener.close(error => error ? reject(error) : resolve());
    });
  }

  async function startApp(port) {
    child = spawn(process.execPath, ['server/app.js'], {
      env: {
        ...process.env,
        ADMIN_PASSWORD: password,
        ALLOWED_TARGETS: host + ':' + port,
        CAMPUS_MONITOR_ENABLED: 'false',
        CHECK_INTERVAL_MS: '60000',
        DATA_FILE: dataFile,
        HOST: host,
        MONGODB_URI: '',
        NODE_ENV: 'test',
        PORT: '0',
        TRUST_PROXY: 'false',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    session = undefined;
    base = await new Promise((resolve, reject) => {
      let output = '';
      let errors = '';
      const timer = setTimeout(() => reject(new Error('Startup timeout: ' + errors)), 5000);
      child.stderr.on('data', chunk => { errors += chunk; });
      child.once('error', error => { clearTimeout(timer); reject(error); });
      child.once('exit', code => {
        clearTimeout(timer);
        reject(new Error('Test app exited during startup (' + code + '): ' + errors));
      });
      child.stdout.on('data', chunk => {
        output += chunk;
        const match = output.match(/http:\/\/127\.0\.0\.1:\d+/);
        if (match) {
          clearTimeout(timer);
          resolve(match[0]);
        }
      });
    });
  }

  async function stopApp() {
    if (!child?.pid || child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, 'exit');
    child.kill('SIGTERM');
    await exited;
  }

  function request(route, method = 'GET', body) {
    const headers = {};
    if (session) headers.Cookie = session;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    return fetch(base + route, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(3000),
    });
  }

  async function login() {
    const response = await request('/api/login', 'POST', {password});
    assert.equal(response.status, 200);
    session = response.headers.get('set-cookie').split(';')[0];
  }

  try {
    const port = await startListener();
    await startApp(port);
    const service = {name: 'Disposable TCP test', host, port};
    assert.equal((await request('/api/services', 'POST', service)).status, 401);
    await login();
    assert.equal((await request('/api/services', 'POST', {...service, port: 65536})).status, 400);
    assert.equal((await request('/api/services', 'POST', {...service, host: 'localhost'})).status, 400);

    const added = await request('/api/services', 'POST', service);
    assert.equal(added.status, 201);
    const {id} = await added.json();
    const route = '/api/services/' + id;
    const summary = async () => (await (await request('/api/services')).json())
      .find(item => item.id === id);
    assert.equal((await summary()).status, 'unknown');
    const edited = await request(route, 'PATCH', {name: 'Renamed fixture', enabled: false});
    assert.equal((await edited.json()).name, 'Renamed fixture');
    assert.equal((await summary()).status, 'paused');
    assert.equal((await request(route + '/check', 'POST')).status, 409);
    assert.equal((await request(route, 'PATCH', {enabled: true})).status, 200);

    async function check(expected) {
      const response = await request(route + '/check', 'POST');
      assert.equal(response.status, 200);
      const result = await response.json();
      assert.equal(result.reachable, expected);
      assert.equal(typeof result.latencyMs, 'number');
      assert.ok(Number.isFinite(Date.parse(result.checkedAt)));
    }

    await check(true);
    await stopListener();
    await check(false);
    assert.equal((await summary()).status, 'unreachable');
    await startListener(port);
    await check(true);
    assert.equal((await summary()).status, 'reachable');

    await stopApp();
    const persisted = JSON.parse(await fs.readFile(dataFile, 'utf8'));
    persisted.checks.at(-1).checkedAt = new Date(Date.now() - 600000).toISOString();
    await fs.writeFile(dataFile, JSON.stringify(persisted));
    await startApp(port);
    assert.equal((await request(route + '/check', 'POST')).status, 401);
    await login();
    assert.equal((await summary()).status, 'stale');
    const history = await (await request(route + '/history')).json();
    assert.deepEqual(history.map(item => item.reachable), [true, false, true]);

    assert.equal((await request(route, 'DELETE')).status, 200);
    assert.deepEqual(await (await request('/api/services')).json(), []);
    assert.equal((await request(route + '/history')).status, 404);
    const events = await (await request('/api/events')).json();
    for (const action of ['service-added', 'service-updated', 'service-deleted']) {
      assert.ok(events.some(event => event.action === action), action + ' not recorded');
    }
  } finally {
    await stopApp();
    await stopListener();
    await fs.rm(directory, {recursive: true, force: true});
  }
});
