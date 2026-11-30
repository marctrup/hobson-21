import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import PrototypeDescription from "@/pages/PrototypeDescription";

const renderPage = () => render(<HelmetProvider><PrototypeDescription /></HelmetProvider>);

describe("Prototype Description chat timeline", () => {
  it("opens directly with the Unit timeline in conversation, without a summary preamble or answer panel", () => {
    renderPage();
    const conversation = screen.getByRole("log", { name: "Conversation" });
    const answer = within(conversation).getByRole("article", { name: "Soho House unit timeline" });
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
    fireEvent.click(screen.getByRole("button", { name: "Read extracted description: Reversionary lease dated 17 September, 17 September 2014" }));
    expect(screen.getByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Read extracted description: Lease of restaurant unit at/ }));
    expect(screen.queryByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeNull();
    expect(screen.getByText(/Basic rent £43,500/)).toBeInTheDocument();
  });

  it("answers an occupancy question directly with a timeline excluding earlier Unit history", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "Describe the current occupancy" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    const answer = screen.getByRole("article", { name: "Soho House occupancy timeline" });
    expect(within(answer).queryByRole("region", { name: "Earlier occupancy" })).toBeNull();
    expect(within(answer).getByRole("region", { name: "Current occupancy" })).toBeInTheDocument();
    expect(within(answer).getByRole("region", { name: "Future arrangement" })).toBeInTheDocument();
  });

  it("uses the same current-occupancy offer for an unrelated request", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "What is the weather?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getAllByText("Would you like me to summarise the current occupancy?")).toHaveLength(2);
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
