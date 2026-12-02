import { z } from "zod";

/** Syntax validation is not proof of mailbox ownership. */
export function isMarketingEmailValid(email: string): boolean {
  return z.string().email().safeParse(email.trim()).success;
}

export const MARKETING_MAX_FILES = 10;
export const MARKETING_MAX_FILE_BYTES = 25 * 1024 * 1024;
export const MARKETING_FILE_ACCEPT = ".pdf,.doc,.docx,.png,.jpg,.jpeg,.tif,.tiff";

const SUPPORTED_EXTENSIONS = new Set(["pdf", "doc", "docx", "png", "jpg", "jpeg", "tif", "tiff"]);

export type MarketingFile = Pick<File, "name" | "size">;

export type MarketingFileSelection<T extends MarketingFile> = {
  accepted: T[];
  errors: string[];
};

const extensionOf = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";
const fileKey = (file: MarketingFile) => `${file.name.toLowerCase()}:${file.size}`;

/** Validate selection only. No file contents are read and nothing leaves the browser. */
export function selectMarketingFiles<T extends MarketingFile>(
  incoming: T[],
  existing: T[] = [],
): MarketingFileSelection<T> {
  const accepted: T[] = [];
  const errors: string[] = [];
  const known = new Set(existing.map(fileKey));

  for (const file of incoming) {
    if (existing.length + accepted.length >= MARKETING_MAX_FILES) {
      errors.push(`Choose up to ${MARKETING_MAX_FILES} documents for one Unit.`);
      break;
    }
    if (!SUPPORTED_EXTENSIONS.has(extensionOf(file.name))) {
      errors.push(`${file.name}: choose a PDF, Word document or scanned image.`);
      continue;
    }
    if (file.size > MARKETING_MAX_FILE_BYTES) {
      errors.push(`${file.name}: this file is larger than 25 MB.`);
      continue;
    }
    if (known.has(fileKey(file))) {
      errors.push(`${file.name} has already been selected.`);
      continue;
    }
    known.add(fileKey(file));
    accepted.push(file);
  }

  return { accepted, errors: [...new Set(errors)] };
}

export function formatMarketingFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
