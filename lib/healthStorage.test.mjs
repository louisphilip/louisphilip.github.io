import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  parseStoredRecord,
  countCompletedTasks,
  calculateProgressPercent,
} from "./healthStorage.js";

describe("parseStoredRecord", () => {
  it("merges valid JSON objects over the fallback", () => {
    const fallback = { a: "default", b: "keep" };
    assert.deepEqual(parseStoredRecord('{"a":"custom"}', fallback), {
      a: "custom",
      b: "keep",
    });
  });

  it("falls back safely on null, arrays, primitives, or malformed JSON", () => {
    const fallback = { a: 1 };
    assert.deepEqual(parseStoredRecord("null", fallback), { a: 1 });
    assert.deepEqual(parseStoredRecord("[]", fallback), { a: 1 });
    assert.deepEqual(parseStoredRecord('"hello"', fallback), { a: 1 });
    assert.deepEqual(parseStoredRecord("{broken json", fallback), { a: 1 });
    assert.deepEqual(parseStoredRecord(null, fallback), { a: 1 });
  });
});

describe("countCompletedTasks", () => {
  const tasks = [{ id: "t1" }, { id: "t2" }, { id: "t3" }];

  it("counts only active tasks and ignores stale keys", () => {
    const stored = { t1: true, t2: false, stale_task: true, another_old: true };
    assert.equal(countCompletedTasks(stored, tasks), 1);
  });

  it("handles null or invalid state without throwing", () => {
    assert.equal(countCompletedTasks(null, tasks), 0);
    assert.equal(countCompletedTasks({}, []), 0);
  });
});

describe("calculateProgressPercent", () => {
  it("clamps between 0 and 100 and handles zero total", () => {
    assert.equal(calculateProgressPercent(0, 0), 0);
    assert.equal(calculateProgressPercent(3, 9), 33);
    assert.equal(calculateProgressPercent(9, 9), 100);
    assert.equal(calculateProgressPercent(12, 9), 100);
  });
});
