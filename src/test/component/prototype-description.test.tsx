import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import PrototypeDescription from "@/pages/PrototypeDescription";

const renderPage = () => render(<HelmetProvider><PrototypeDescription /></HelmetProvider>);

describe("Prototype Description chat timeline", () => {
  it("offers both summaries and shows all history only after that choice", () => {
    renderPage();
    expect(screen.queryByRole("article")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Occupancy history" }));
    const conversation = screen.getByRole("log", { name: "Conversation" });
    const answer = within(conversation).getByRole("article", { name: "Soho House occupancy history timeline" });
    expect(within(answer).getByRole("region", { name: "Earlier occupancy" })).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Current occupancy" })).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Future arrangement" })).toBeInTheDocument();
    expect(within(answer).queryByText(/current documented occupier/)).toBeNull();
    expect(within(answer).getByText("11 distinct papers")).toBeInTheDocument();
    expect(within(answer).getByText("Supplemental Agreement dated 3 January")).toBeInTheDocument();
    expect(within(answer).queryByText("Earlier agreement varied")).toBeNull();
    expect(within(answer).queryByText("The future term is inconsistent")).toBeNull();
    expect(screen.queryByRole("region", { name: "Soho House unit timeline" })).toBeNull();
  });

  it("reveals one extracted description at a time in chat", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Occupancy history" }));
    fireEvent.click(screen.getByRole("button", { name: "Read extracted description: Reversionary lease dated 17 September, 17 September 2014" }));
    expect(screen.getByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Read extracted description: Lease of restaurant unit at/ }));
    expect(screen.queryByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeNull();
    expect(screen.getByText(/Basic rent £43,500/)).toBeInTheDocument();
  });

  it("answers the current choice directly with only current occupancy papers", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Current occupancy" }));

    const answer = screen.getByRole("article", { name: "Soho House current occupancy timeline" });
    expect(within(answer).queryByRole("region", { name: "Earlier occupancy" })).toBeNull();
    expect(within(answer).getByRole("region", { name: "Current occupancy" })).toBeInTheDocument();
    expect(within(answer).queryByRole("region", { name: "Future arrangement" })).toBeNull();
    expect(within(answer).getByText("7 distinct papers")).toBeInTheDocument();
  });

  it("offers both summaries for an unrelated request", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "What is the weather?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getAllByRole("group", { name: "Choose an occupancy summary" })).toHaveLength(2);
  });

  it("answers a typed history request with all history rather than current occupancy", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "Summarise occupancy history" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    const answer = screen.getByRole("article", { name: "Soho House occupancy history timeline" });
    expect(within(answer).getByRole("region", { name: "Earlier occupancy" })).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Future arrangement" })).toBeInTheDocument();
  });

  it("answers a specific checks question directly with three concise findings", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "What needs checking?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    const checks = screen.getByRole("region", { name: "Points worth checking" });
    expect(within(checks).getByText("The future term is inconsistent")).toBeInTheDocument();
    expect(within(checks).getByText("A referenced agreement is missing")).toBeInTheDocument();
    expect(within(checks).getByText("One description appears twice")).toBeInTheDocument();
  });
});
