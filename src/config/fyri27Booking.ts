export const FYRI27_BOOKING = {
  destinationName: "Fyri Trail 2027",
  returnPath: "/destinations/fyri27",
  sharedPrice: 12500,
  soloPrice: 15500,
  depositPerPerson: 5000,
  distances: ["18km", "29km", "56km"],
};

export const fyri27DepositTotal = (participants: number) =>
  FYRI27_BOOKING.depositPerPerson * participants;