import { describe, expect, it } from "vitest";
import { FYRI27_BOOKING, fyri27DepositTotal } from "./fyri27Booking";

describe("Fyri 2027 booking prices", () => {
  it("charges 12,500 DKK per person for a shared room", () => {
    expect(FYRI27_BOOKING.sharedPrice).toBe(12500);
  });
  it("charges 15,500 DKK per person for a solo room", () => {
    expect(FYRI27_BOOKING.soloPrice).toBe(15500);
  });
  it("calculates deposit per participant", () => {
    expect(fyri27DepositTotal(1)).toBe(5000);
    expect(fyri27DepositTotal(2)).toBe(10000);
  });
});