import fs from "fs/promises";

export async function safeUnlink(filepath: string) {
  try {
    await fs.unlink(filepath);
  } catch {
    // ignore (file missing etc.)
  }
}
