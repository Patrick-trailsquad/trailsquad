import { describe, expect, it } from "vitest";
import { getSessionEndDate, isPastSession } from "./trainingSessionStatus";
import { TRAINING_SESSIONS_2027 } from "@/config/trainingSessions2027";

describe("2027 training end times", () => {
  it.each([
    [0, new Date(2027, 1, 6, 11, 30)],
    [1, new Date(2027, 1, 27, 2, 0)],
    [2, new Date(2027, 3, 17, 13, 0)],
    [3, new Date(2027, 4, 15, 12, 0)],
  ] as const)("ends session index %s at the stated time", (index, expected) => {
    expect(getSessionEndDate(TRAINING_SESSIONS_2027[index])).toEqual(expected);
  });

  it("keeps night training active until 02:00 the following day", () => {
    const session = TRAINING_SESSIONS_2027[1];
    expect(isPastSession(session, new Date(2027, 1, 26, 23, 30))).toBe(false);
    expect(isPastSession(session, new Date(2027, 1, 27, 1, 59))).toBe(false);
    expect(isPastSession(session, new Date(2027, 1, 27, 2, 1))).toBe(true);
  });
});