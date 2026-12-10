import assert from "node:assert/strict";
import type { Server } from "node:http";
import { after, before, test } from "node:test";
import jwt from "jsonwebtoken";

const testSecret = "taskora-route-tests-only-secret";
const testUserId = "507f1f77bcf86cd799439011";
let server: Server;
let baseUrl: string;

before(async () => {
  process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/taskora-route-tests";
  process.env.JWT_SECRET = testSecret;
  const { default: app } = await import("../src/app");
  server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Test HTTP server did not bind to a TCP port");
  baseUrl = `http://127.0.0.1:${address.port}/api`;
});

after(async () => {
  if (server?.listening) {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
});

const request = (path: string, init?: RequestInit) => fetch(`${baseUrl}${path}`, init);
const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body)
});
const bearer = jwt.sign({}, testSecret, { subject: testUserId });

test("health endpoint responds without a database connection", async () => {
  const response = await request("/health");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("authentication routes validate request bodies before database access", async () => {
  const signup = await request("/auth/signup", json({ name: "A", email: "not-an-email", password: "short" }));
  assert.equal(signup.status, 400);
  assert.equal((await signup.json()).message, "Invalid request");

  const login = await request("/auth/login", json({ email: "not-an-email", password: "short" }));
  assert.equal(login.status, 400);
  assert.equal((await login.json()).message, "Invalid request");
});

test("profile and all task operations require a valid bearer token", async () => {
  const routes: Array<[string, string]> = [
    ["GET", "/auth/me"],
    ["GET", "/tasks"],
    ["POST", "/tasks"],
    ["PATCH", `/tasks/${testUserId}`],
    ["DELETE", `/tasks/${testUserId}`]
  ];

  for (const [method, path] of routes) {
    const response = await request(path, { method });
    assert.equal(response.status, 401, `${method} ${path} should require authentication`);
  }
});

test("task create and update validate authenticated request bodies", async () => {
  const headers = { Authorization: `Bearer ${bearer}`, "Content-Type": "application/json" };
  const create = await request("/tasks", {
    method: "POST",
    headers,
    body: JSON.stringify({ title: "", priority: "urgent" })
  });
  assert.equal(create.status, 400);
  assert.equal((await create.json()).message, "Invalid request");

  const update = await request(`/tasks/${testUserId}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ status: "unknown" })
  });
  assert.equal(update.status, 400);
  assert.equal((await update.json()).message, "Invalid request");
});

test("malformed JSON is returned as a client error", async () => {
  const response = await request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{invalid"
  });
  assert.equal(response.status, 400);
});
