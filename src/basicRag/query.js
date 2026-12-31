import { retrieveChuncks } from './retrieveChunks.js'
import { createEmbeddings } from "./cretaeEmbeddings.js";
import { buildContext } from './buildContext.js';
import { generateResponse } from './generateResponse.js';

const query = 'who is messi';
const [embeddings] = await createEmbeddings([query]);
const releveantChunks = await retrieveChuncks(embeddings);
const context = buildContext(releveantChunks)
const response = await generateResponse(query, context);
console.log('response :', response);