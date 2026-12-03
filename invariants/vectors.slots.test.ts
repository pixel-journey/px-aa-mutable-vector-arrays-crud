import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { MAX_VEC_LEN, push, slotsLeft } from "./vectors.ts";

describe("slotsLeft", () => {
  it("starts at 64 and drops by one after a push", () => {
    assert.equal(slotsLeft({}, "tags"), MAX_VEC_LEN);
    const one = push({}, "tags", "string_vec", "a");
    assert.equal(slotsLeft(one, "tags"), MAX_VEC_LEN - 1);
  });
});
