import { describe, it, expect } from "vitest";
import { hideDraftsInProduction, posts } from "./blog";

describe("hideDraftsInProduction", () => {
  it("drops drafts in production", () => {
    const slugs = hideDraftsInProduction(posts, "production").map((p) => p.slug);
    expect(slugs).toContain("learning-rust-in-3-weeks");
    expect(slugs).not.toContain("netflix-learnings");
  });

  it("keeps drafts outside production", () => {
    const slugs = hideDraftsInProduction(posts, "development").map((p) => p.slug);
    expect(slugs).toContain("netflix-learnings");
  });
});
