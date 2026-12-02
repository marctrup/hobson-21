import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { fireEvent, screen, within } from "@testing-library/react";
import { renderWithProviders } from "../utils";
import PrototypeMarketing from "@/pages/PrototypeMarketing";

describe("Prototype Marketing page", () => {
  it("keeps the workspace preview independent of email admission", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    expect(screen.queryByRole("button", { name: /sample Unit/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /^Papers$/ }));
    expect(screen.getByRole("tab", { name: /^Papers$/ })).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("button", { name: "Browse Unit documents" }));
    expect(screen.getByLabelText("Email address")).toHaveValue("");
    expect(document.querySelector('input[type="file"]')).toBeNull();
  });
  it("requires email entry before document browsing", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    expect(document.querySelector('input[type="file"]')).toBeNull();
    await user.click(screen.getByRole("button", { name: "Browse Unit documents" }));
    expect(screen.getByRole("textbox", { name: "Email address" })).toHaveValue("");
    expect(document.querySelector('input[type="file"]')).toBeNull();
  });

  it("rejects invalid email input without advancing to verification", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    await user.click(screen.getByRole("button", { name: "Browse Unit documents" }));
    await user.type(screen.getByLabelText("Email address"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByLabelText("Email address")).toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByLabelText("Verification code")).not.toBeInTheDocument();
  });

  it("does not treat valid email syntax as verified mailbox ownership", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    await user.click(screen.getByRole("button", { name: "Browse Unit documents" }));
    await user.type(screen.getByLabelText("Email address"), "reader@example.org");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByLabelText("Verification code")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Verify and upload" })).toBeDisabled();
    expect(document.querySelector('input[type="file"]')).toBeNull();
    await user.click(screen.getByRole("button", { name: "Change email" }));
    expect(screen.getByLabelText("Email address")).toHaveValue("reader@example.org");
    await user.click(screen.getByRole("button", { name: /^Back$/ }));
    await user.click(screen.getByRole("button", { name: "Browse Unit documents" }));
    expect(screen.getByLabelText("Email address")).toHaveValue("");
  });

  it("cannot bypass email entry by dropping a file", () => {
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    fireEvent.drop(screen.getByRole("button", { name: "Browse Unit documents" }), {
      dataTransfer: { files: [new File(["lease"], "lease.pdf", { type: "application/pdf" })] },
    });
    expect(screen.getByLabelText("Email address")).toHaveValue("");
    expect(document.querySelector('input[type="file"]')).toBeNull();
  });

  it("places the rent review memorandum after the deed of variation", () => {
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    const timeline = screen.getByLabelText("Illustrative document timeline");
    const entries = within(timeline).getAllByRole("listitem").map((item) => item.textContent ?? "");
    expect(entries).toHaveLength(5);
    const variation = entries.findIndex((text) => text.includes("Deed of Variation"));
    const review = entries.findIndex((text) => text.includes("Rent Review Memorandum"));
    expect(variation).toBeGreaterThanOrEqual(0);
    expect(review).toBeGreaterThan(variation);
    expect(entries[review]).toContain("25 December 2023");
    expect(entries[review]).not.toContain("Lease of restaurant unit");
  });

  it("orders the sample documents lease, licence to alter, deed of variation, rent review memorandum, licence to assign", () => {
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    const timeline = screen.getByLabelText("Illustrative document timeline");
    const entries = within(timeline).getAllByRole("listitem").map((item) => item.textContent ?? "");
    expect(entries).toHaveLength(5);
    const labels = entries.map((text) => text.replace(/[^A-Za-z ]/g, "").trim());
    expect(labels).toEqual([
      "Lease",
      "Licence to Alter",
      "Deed of Variation",
      "Rent Review Memorandum",
      "Licence to Assign",
    ]);
    expect(entries.join(" ")).not.toContain("Reversionary");
  });

  it("counts every sample document in the papers list", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    await user.click(screen.getByRole("tab", { name: /^Papers$/ }));
    expect(screen.getByText("5 documents")).toBeInTheDocument();
    expect(screen.getByText("Rent Review Memorandum dated 2023")).toBeInTheDocument();
  });
});
