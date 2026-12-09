import { expect, test } from "bun:test";
import { answerDuration, answerMotion } from "./motion";

test("question precedes reply and metrics", () => {
  const a = answerMotion(40);
  expect(a.question).toBe(1);
  expect(a.reply).toBe(0);
  expect(a.metrics).toBe(0);
  expect(answerMotion(100).reply).toBe(1);
});
test("insights are staggered and hold only extends complete result", () => {
  const a = answerMotion(145);
  expect(a.insights[0]).toBe(1);
  expect(a.insights[2]).toBe(0);
  expect(answerDuration()).toBe(240);
  expect(answerDuration(90)).toBe(300);
  expect(answerMotion(145, 90).insights).toEqual(a.insights);
});
