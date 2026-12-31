import { loadDucuments } from "./loadDocument.js";
import { chunkDocument } from './chunkDocument.js';
import { createEmbeddings } from "./cretaeEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";
import fs from 'node:fs/promises';

await indexDocs('./src/docs/sam.txt');
await indexDocs('./src/docs/elonMusk.txt');
await indexDocs('./src/docs/messi.txt');

async function indexDocs(filePath) {
    const data = await loadDucuments(filePath);
    const chunks = chunkDocument(data);
    const embeddings = await createEmbeddings(chunks);
    await storeEmbeddings(filePath, chunks, embeddings);
    // await fs.writeFile('./embeddings.js', JSON.stringify(embeddings, null, 2), 'utf-8');
}

