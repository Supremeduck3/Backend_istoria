import test from "node:test";
import assert from "node:assert/strict";
import { createRequireAdmin } from "../src/middleware/clerkAuth.js";

function response() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("requireAdmin rejects unauthenticated requests", async () => {
  const res = response();
  const next = () => assert.fail("next should not be called");
  const middleware = createRequireAdmin({
    readAuth: () => ({ isAuthenticated: false, userId: null }),
  });

  await middleware({}, res, next);

  assert.equal(res.statusCode, 401);
});

test("requireAdmin rejects users without the admin role", async () => {
  const res = response();
  const next = () => assert.fail("next should not be called");
  const middleware = createRequireAdmin({
    readAuth: () => ({ isAuthenticated: true, userId: "user_visitor" }),
    getUser: async () => ({ publicMetadata: { role: "visitor" } }),
  });

  await middleware({}, res, next);

  assert.equal(res.statusCode, 403);
});

test("requireAdmin allows users with the admin role", async () => {
  const res = response();
  let nextCalled = false;
  const middleware = createRequireAdmin({
    readAuth: () => ({ isAuthenticated: true, userId: "user_admin" }),
    getUser: async () => ({ publicMetadata: { role: "admin" } }),
  });

  await middleware({}, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
});
