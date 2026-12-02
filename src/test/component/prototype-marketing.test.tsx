import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithProviders } from "../utils";
import PrototypeMarketing from "@/pages/PrototypeMarketing";

describe("Prototype Marketing page", () => {
  it("selects a document locally and leads to the full demonstration", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    const lease = new File(["lease"], "soho-lease.pdf", { type: "application/pdf" });

    await user.upload(screen.getByLabelText("Choose Unit documents"), lease);
    expect(screen.getByText("soho-lease.pdf")).toBeInTheDocument();
    expect(screen.getByText("Preview only: your files stay in this browser. They are not uploaded or read.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Continue with 1 document" }));
    expect(screen.getByText("Your documents are ready for a full demonstration.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Arrange my full demonstration" })).toHaveAttribute("href", "/contact");
  });

  it("removes a selected document", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    await user.upload(screen.getByLabelText("Choose Unit documents"), new File(["lease"], "lease.pdf", { type: "application/pdf" }));

    await user.click(screen.getByRole("button", { name: "Remove lease.pdf" }));
    expect(screen.queryByText("lease.pdf")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Continue with/ })).not.toBeInTheDocument();
  });

  it("shows an error for an unsupported document", async () => {
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });
    const dropzone = screen.getByText("Drop a Unit’s documents here").closest("label");
    expect(dropzone).not.toBeNull();
    fireEvent.drop(dropzone!, { dataTransfer: { files: [new File(["sheet"], "rent-roll.xlsx", { type: "application/vnd.ms-excel" })] } });

    expect(screen.getByRole("alert")).toHaveTextContent("rent-roll.xlsx: choose a PDF, Word document or scanned image.");
    expect(screen.queryByText("1 document selected")).not.toBeInTheDocument();
  });

  it("switches the sample between current occupancy and full history", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PrototypeMarketing />, { route: "/prototype-marketing" });

    expect(screen.getByText("3 illustrative entries")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Occupancy history" }));
    expect(screen.getByText("5 illustrative entries")).toBeInTheDocument();
    expect(screen.getByText("Lease of restaurant unit")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Current occupancy" }));
    expect(screen.queryByText("Lease of restaurant unit")).not.toBeInTheDocument();
  });
});
