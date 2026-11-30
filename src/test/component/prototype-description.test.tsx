import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import PrototypeDescription from "@/pages/PrototypeDescription";

const renderPage = () => render(<HelmetProvider><PrototypeDescription /></HelmetProvider>);

describe("Prototype Description chat answer", () => {
  it("opens with a concise Unit summary inside the conversation and no answer panel", () => {
    renderPage();
    const conversation = screen.getByRole("log", { name: "Conversation" });
    const answer = within(conversation).getByRole("article", { name: "Soho House unit summary" });
    expect(within(answer).getByRole("heading", { name: "Soho House" })).toBeInTheDocument();
    expect(within(answer).getByText("11 distinct papers")).toBeInTheDocument();
    expect(within(answer).getAllByText(/£1,050,000/).length).toBeGreaterThan(0);
    expect(within(answer).queryByRole("region", { name: "Earlier occupancy" })).toBeNull();
    expect(within(answer).queryByText("The future term is inconsistent")).toBeNull();
    expect(screen.queryByRole("region", { name: "Soho House unit summary" })).toBeNull();
  });

  it("reveals the grouped timeline and one extracted description at a time in chat", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: /Show Unit timeline/ }));
    expect(screen.getByRole("region", { name: "Earlier occupancy" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Current occupancy" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Future arrangement" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Read extracted description: Current lease, 17 September 2014" }));
    expect(screen.getByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Read extracted description: Original restaurant lease/ }));
    expect(screen.queryByText(/Term is 15 years from 1 July 2014 to 30 June 2029/)).toBeNull();
    expect(screen.getByText(/Basic rent £43,500/)).toBeInTheDocument();
  });

  it("answers an occupancy question in chat without earlier Unit history", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText("Ask Hobson"), { target: { value: "Describe the current occupancy" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    const answer = screen.getByRole("article", { name: "Soho House current occupancy" });
    fireEvent.click(within(answer).getByRole("button", { name: /Show occupancy timeline/ }));
    expect(within(answer).queryByRole("region", { name: "Earlier occupancy" })).toBeNull();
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
