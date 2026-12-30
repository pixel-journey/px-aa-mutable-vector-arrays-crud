import assert from "node:assert/strict";
import test from "node:test";
import { INT64_MAX, UINT64_MAX, eraseAt, push } from "./vectors.ts";

test("erasing index 0 slides 3 into the old slot of 2", () => {
  let map = push({}, "scores", "int64_vec", 1n);
  map = push(map, "scores", "int64_vec", 2n);
  map = push(map, "scores", "int64_vec", 3n);
  map = eraseAt(map, "scores", 0);
  const row = map.scores;
  if (!row || row.kind !== "int64_vec") throw new Error("missing scores");
  assert.deepEqual([...row.value], [2n, 3n]);
  assert.throws(() => eraseAt(map, "scores", 2), /bad index/);
});

test("the last int64 fits and the next one does not", () => {
  const top = push({}, "scores", "int64_vec", INT64_MAX);
  const row = top.scores;
  if (!row || row.kind !== "int64_vec") throw new Error("missing scores");
  assert.equal(row.value[0], 9223372036854775807n);
  assert.throws(() => push({}, "scores", "int64_vec", INT64_MAX + 1n), /out of range/);
  const wide = push({}, "ids", "uint64_vec", UINT64_MAX);
  const ids = wide.ids;
  if (!ids || ids.kind !== "uint64_vec") throw new Error("missing ids");
  assert.equal(ids.value[0], 18446744073709551615n);
  assert.throws(() => push({}, "ids", "uint64_vec", UINT64_MAX + 1n), /out of range/);
  const text = push({}, "tags", "string_vec", "x".repeat(256));
  assert.equal(text.tags?.value.length, 1);
});
