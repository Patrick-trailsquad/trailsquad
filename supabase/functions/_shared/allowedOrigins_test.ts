import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { isAllowedOrigin, resolveReturnOrigin, resolveReturnPath } from "./allowedOrigins.ts";

const req = (headers: Record<string, string>) => new Request("https://x.test", { headers });

Deno.test("our own sites are allowed as return destinations", () => {
  assertEquals(resolveReturnOrigin(req({ origin: "https://www.trailsquad.dk" })), "https://www.trailsquad.dk");
  assertEquals(
    isAllowedOrigin("https://id-preview--2796521d-c812-4744-b56b-2f558a7cf667.lovable.app"),
    true,
  );
  assertEquals(
    resolveReturnOrigin(req({ referer: "https://trailsquad.lovable.app/destinations/fyri27?x=1" })),
    "https://trailsquad.lovable.app",
  );
});

Deno.test("foreign sites fall back to trailsquad.dk", () => {
  assertEquals(resolveReturnOrigin(req({ origin: "https://evil.example" })), "https://trailsquad.dk");
  assertEquals(resolveReturnOrigin(req({ origin: "https://trailsquad.dk.evil.example" })), "https://trailsquad.dk");
  assertEquals(resolveReturnOrigin(req({ origin: "https://other-project.lovable.app" })), "https://trailsquad.dk");
  assertEquals(resolveReturnOrigin(req({})), "https://trailsquad.dk");
});

Deno.test("return path must be a plain path on the site", () => {
  assertEquals(resolveReturnPath("/destinations/fyri27", "/"), "/destinations/fyri27");
  assertEquals(resolveReturnPath("//evil.example", "/"), "/");
  assertEquals(resolveReturnPath("/a?next=https://evil.example", "/"), "/");
  assertEquals(resolveReturnPath("@evil.example", "/"), "/");
  assertEquals(resolveReturnPath(undefined, "/destinations/kangnu26"), "/destinations/kangnu26");
});
