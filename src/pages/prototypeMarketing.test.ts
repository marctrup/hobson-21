import { describe, expect, it } from "vitest";
import {
  formatMarketingFileSize,
  isMarketingEmailValid,
  MARKETING_MAX_FILE_BYTES,
  selectMarketingFiles,
} from "./prototypeMarketing";

const file = (name: string, size = 1024) => ({ name, size });

describe("Marketing email syntax", () => {
  it("requires a complete email address before the code screen", () => {
    expect(isMarketingEmailValid("")).toBe(false);
    expect(isMarketingEmailValid("reader")).toBe(false);
    expect(isMarketingEmailValid("reader@" )).toBe(false);
    expect(isMarketingEmailValid("reader@example.org")).toBe(true);
    expect(isMarketingEmailValid(" reader@example.org ")).toBe(true);
  });
});

describe("Prototype Marketing document selection", () => {
  it("accepts property PDFs, Word documents and scanned images", () => {
    const result = selectMarketingFiles([
      file("lease.pdf"),
      file("variation.docx"),
      file("certificate.png"),
      file("scan.tiff"),
    ]);
    expect(result.accepted).toHaveLength(4);
    expect(result.errors).toEqual([]);
  });

  it("rejects an unsupported file without accepting it", () => {
    const result = selectMarketingFiles([file("macro.xlsm")]);
    expect(result.accepted).toEqual([]);
    expect(result.errors).toEqual(["macro.xlsm: choose a PDF, Word document or scanned image."]);
  });

  it("rejects a document over 25 MB", () => {
    const result = selectMarketingFiles([file("large.pdf", MARKETING_MAX_FILE_BYTES + 1)]);
    expect(result.accepted).toEqual([]);
    expect(result.errors).toEqual(["large.pdf: this file is larger than 25 MB."]);
  });

  it("does not select the same document twice", () => {
    const result = selectMarketingFiles([file("lease.pdf")], [file("lease.pdf")]);
    expect(result.accepted).toEqual([]);
    expect(result.errors).toEqual(["lease.pdf has already been selected."]);
  });

  it("limits one Unit to ten selected documents", () => {
    const existing = Array.from({ length: 10 }, (_, index) => file(`paper-${index}.pdf`));
    const result = selectMarketingFiles([file("eleventh.pdf")], existing);
    expect(result.accepted).toEqual([]);
    expect(result.errors).toEqual(["Choose up to 10 documents for one Unit."]);
  });

  it("formats file sizes for the selected-document list", () => {
    expect(formatMarketingFileSize(512)).toBe("512 B");
    expect(formatMarketingFileSize(2048)).toBe("2 KB");
    expect(formatMarketingFileSize(2.5 * 1024 * 1024)).toBe("2.5 MB");
  });
});
