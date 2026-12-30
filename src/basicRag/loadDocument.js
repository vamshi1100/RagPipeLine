import { readFile } from "node:fs/promises";

export async function loadDucuments(filePath) {
    return await readFile(filePath, 'utf-8');
}