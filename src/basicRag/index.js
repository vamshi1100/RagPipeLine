import { loadDucuments } from "./loadDocument.js";
import { chunkDocument } from './chunkDocument.js';
import { createEmbeddings } from "./cretaeEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";
import { embeddingsData } from './embeddings.js'
import fs from 'node:fs/promises';

const filePath = './src/docs/sam.txt';
const data = await loadDucuments(filePath);
// console.log(data)
const chunks = chunkDocument(data);
// console.log(chunks)
// console.log("Total chunks:", chunks.length);

// const embeddings = await createEmbeddings(chunks);
// console.log(embeddings);
// console.log("Total embeddings:", embeddings.length);
const embeddings = embeddingsData;
await storeEmbeddings(filePath, chunks, embeddings);
// await fs.writeFile('./embeddings.js', JSON.stringify(embeddings, null, 2), 'utf-8');

