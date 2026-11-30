import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import PrototypeDescriptionUnitGroup from "@/pages/PrototypeDescriptionUnitGroup";
import PrototypeDescriptionPortfolio from "@/pages/PrototypeDescriptionPortfolio";

const renderPage = (page: React.ReactElement) => render(<HelmetProvider>{page}</HelmetProvider>);

describe("Unit Group description timeline", () => {
  it("opens one period with three entries and reveals the rest only on request", () => {
    renderPage(<PrototypeDescriptionUnitGroup />);
    const answer = screen.getByRole("article", { name: "Burlington Gardens Estate current occupancy timeline" });
    expect(within(answer).getByText("24 Units · 3 ending confirmed")).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "2026 current occupancies" })).toBeInTheDocument();
    expect(within(answer).getByRole("button", { name: "Show all 5 in 2026" })).toBeInTheDocument();
    expect(within(answer).queryByRole("button", { name: "View occupancy: Unit 1, Burlington Gardens Estate" })).toBeNull();

    fireEvent.click(within(answer).getByRole("button", { name: "Show all 5 in 2026" }));
    expect(within(answer).getByRole("button", { name: "View occupancy: Unit 1, Burlington Gardens Estate" })).toBeInTheDocument();
  });

  it("searches the 24 Units and opens one occupancy’s detail", () => {
    renderPage(<PrototypeDescriptionUnitGroup />);
    fireEvent.change(screen.getByPlaceholderText("Find a Unit or occupier"), { target: { value: "Soho House" } });
    expect(screen.getByText("1 matching Unit")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "View occupancy: Soho House, Burlington Gardens Estate" }));
    expect(screen.getByText("£1,050,000")).toBeInTheDocument();
    expect(screen.getByText("11", { exact: true })).toBeInTheDocument();
  });
});

describe("Portfolio description timeline", () => {
  it("aggregates 1,248 Units into periods and shows only three examples", () => {
    renderPage(<PrototypeDescriptionPortfolio />);
    const answer = screen.getByRole("article", { name: "Portfolio current occupancy timeline" });
    expect(within(answer).getByText(/1,248 Units/)).toBeInTheDocument();
    expect(within(answer).getAllByRole("button", { name: /View occupancy:/ })).toHaveLength(3);
    expect(within(answer).getByText(/Three examples only/)).toBeInTheDocument();
  });

  it("bounds a 31-Unit place search to eight readable matches", () => {
    renderPage(<PrototypeDescriptionPortfolio />);
    fireEvent.change(screen.getByPlaceholderText("Find a Unit, Unit Group or occupier"), { target: { value: "Temple Row" } });
    expect(screen.getByText("31 matching Units")).toBeInTheDocument();
    expect(screen.getByText("Showing 8 of 31")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /View occupancy:/ })).toHaveLength(8);
  });

  it("uses the same current-occupancy offer when a request is unrelated", () => {
    renderPage(<PrototypeDescriptionPortfolio />);
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "What is the weather?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getAllByText("Would you like me to summarise the current occupancy?")).toHaveLength(2);
  });
});
