import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import PrototypeDescription from "@/pages/PrototypeDescription";

const renderPage = () => render(<HelmetProvider><PrototypeDescription /></HelmetProvider>);

describe("Prototype Description answer", () => {
  it("opens with the requested Soho House Unit summary and grouped timeline", () => {
    renderPage();
    const answer = screen.getByRole("region", { name: "Soho House unit summary" });
    expect(within(answer).getByRole("heading", { name: "Soho House", level: 1 })).toBeInTheDocument();
    expect(within(answer).getByText("11 distinct papers")).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Earlier occupancy" })).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Current occupancy" })).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Future arrangement" })).toBeInTheDocument();
    expect(within(answer).getAllByText(/£1,050,000/).length).toBeGreaterThan(0);
  });

  it("reveals one extracted description at a time", () => {
    renderPage();
    const current = screen.getByRole("button", { name: "Read extracted description: Current lease, 17 September 2014" });
    fireEvent.click(current);
    expect(screen.getByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Read extracted description: Original restaurant lease/ }));
    expect(screen.queryByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeNull();
    expect(screen.getByText(/Basic rent £43,500/)).toBeInTheDocument();
  });

  it("answers an occupancy question without earlier Unit history", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "Describe the current occupancy" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    const answer = screen.getByRole("region", { name: "Soho House current occupancy" });
    expect(within(answer).queryByRole("region", { name: "Earlier occupancy" })).toBeNull();
    expect(within(answer).getByRole("region", { name: "Future arrangement" })).toBeInTheDocument();
    expect(screen.getByText(/Here is the current occupancy, with earlier Unit history removed/)).toBeInTheDocument();
  });

  it("opens the three specific checks from chat", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "What needs checking?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("The future term is inconsistent")).toBeInTheDocument();
    expect(screen.getByText("A referenced agreement is missing")).toBeInTheDocument();
    expect(screen.getByText("One description appears twice")).toBeInTheDocument();
  });
});
