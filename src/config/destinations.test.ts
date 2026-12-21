import { describe, expect, it } from "vitest";
import { DESTINATIONS, getDestinationById, getDestinationByName } from "./destinations";

describe("Ilulissat admin availability", () => {
  it("keeps Ilulissat in the active admin destinations while awaiting opening", () => {
    const activeDestinations = DESTINATIONS.filter(destination =>
      !["completed", "closed", "tickets-closed"].includes(destination.status)
    );
    expect(activeDestinations.find(destination => destination.id === "ilulissat27"))
      .toMatchObject({
        name: "Ilulissat Træningslejr 2027",
        route: "/destinations/ilulissat27",
        status: "upcoming",
      });
  });

  it("resolves Ilulissat consistently for participant management", () => {
    const destination = getDestinationById("ilulissat27");
    expect(destination).toBeDefined();
    expect(getDestinationByName("Ilulissat Træningslejr 2027")).toBe(destination);
  });
});