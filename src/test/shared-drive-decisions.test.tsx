import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SharedDriveCare } from "@/components/homepage/SharedDriveCare";

const files = [
  "SDAC2209A2 - 32 hamilton gardens quote.pdf",
  "EnvelopePDF.aspx",
  "basaement pump comisioning _report.pdf",
];

const outcomes: Record<string, string> = {
  Ignore: "Ignored in this demonstration",
  Confirm: "Confirmed as unrelated in this demonstration",
  Move: "Move noted in this demonstration · original remains in your drive",
};

afterEach(cleanup);

describe("Shared-drive illustrative file decisions", () => {
  for (const name of files) {
    for (const action of Object.keys(outcomes)) {
      it(`${action} records only the decision for ${name}`, () => {
        render(<SharedDriveCare />);
        fireEvent.click(screen.getByRole("button", { name: /Needs your attention/ }));
        const row = within(screen.getByRole("listitem", { name }));
        fireEvent.click(row.getByRole("button", { name: action }));
        expect(row.getByRole("status")).toHaveTextContent(outcomes[action]);
        expect(row.queryByRole("button")).not.toBeInTheDocument();
        for (const other of files.filter((file) => file !== name)) {
          const otherRow = within(screen.getByRole("listitem", { name: other }));
          for (const otherAction of Object.keys(outcomes)) {
            expect(otherRow.getByRole("button", { name: otherAction })).toBeEnabled();
          }
        }
        expect(screen.getAllByText(name, { exact: true })).toHaveLength(2);
      });
    }
  }
});
