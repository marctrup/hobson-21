import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SharedDriveCare } from "@/components/homepage/SharedDriveCare";

const files = [
  "SDAC2209A2 - 32 hamilton gardens quote.pdf",
  "EnvelopePDF.aspx",
  "basaement pump comisioning _report.pdf",
];

afterEach(cleanup);

describe("Shared-drive illustrative file decisions", () => {
  for (const name of files) {
    for (const action of ["Ignore", "Confirm"]) {
      it(`${action} records only the decision for ${name}`, () => {
        render(<SharedDriveCare />);
        const row = within(screen.getByRole("listitem", { name }));
        fireEvent.click(row.getByRole("button", { name: action }));
        expect(row.getByRole("status")).toHaveTextContent(
          action === "Ignore" ? "Ignored in this demonstration" : "Confirmed as unrelated in this demonstration",
        );
        expect(row.queryByRole("button")).not.toBeInTheDocument();
        for (const other of files.filter((file) => file !== name)) {
          const otherRow = within(screen.getByRole("listitem", { name: other }));
          expect(otherRow.getByRole("button", { name: "Ignore" })).toBeEnabled();
          expect(otherRow.getByRole("button", { name: "Confirm" })).toBeEnabled();
        }
        expect(screen.getAllByText(name, { exact: true })).toHaveLength(2);
      });
    }
  }
});