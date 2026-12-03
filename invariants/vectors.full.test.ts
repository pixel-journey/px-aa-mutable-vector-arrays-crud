import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { MAX_VEC_LEN, isFull, push, slotsLeft } from "./vectors.ts";

describe("isFull / slotsLeft", () => {
  it("is full after MAX_VEC_LEN pushes", () => {
    let map = {};
    for (let i = 0; i < MAX_VEC_LEN; i++) {
      map = push(map, "tags", "string_vec", `t${i}`);
    }
    assert.equal(slotsLeft(map, "tags"), 0);
    assert.equal(isFull(map, "tags"), true);
    assert.equal(isFull({}, "tags"), false);
  });
});
