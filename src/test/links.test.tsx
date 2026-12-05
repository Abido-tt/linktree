import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Index, SECTIONS } from "../routes/index";

describe("Links configuration", () => {
  it("puts Steam and Valorant together in Play", () => {
    const allLinks = SECTIONS.flatMap(s => s.links);
    expect(allLinks).toHaveLength(11);
    
    const expectedOrder = [
      "GitHub", "Chess.com", "Steam", "Valorant", "Letterboxd", "Spotify",
      "Instagram", "TikTok", "Snapchat", "Facebook", "Discord"
    ];
    
    expect(allLinks.map(l => l.name)).toEqual(expectedOrder);
    expect(SECTIONS.find(s => s.label.includes("Play"))?.links.map(l => l.name)).toEqual(["Chess.com", "Steam", "Valorant"]);
  });

  it("should have valid URLs for all links", () => {
    const allLinks = SECTIONS.flatMap(s => s.links);
    allLinks.filter(link => link.url).forEach(link => {
      expect(link.url).toMatch(/^https?:\/\//);
    });
    expect(allLinks.find(link => link.name === "Discord")?.url).toBe("https://discord.com/users/790953471159042058");
  });

  it("copies the Valorant username when its card is clicked", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });

    render(<Index />);
    fireEvent.click(screen.getByRole("button", { name: "Copy Valorant username Abido#505" }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith("Abido#505"));
    expect(await screen.findByText("Copied!")).toBeTruthy();
  });
});
