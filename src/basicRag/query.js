import { retrieveChuncks } from './retrieveChunks.js'
import { createEmbeddings } from "./cretaeEmbeddings.js";
import { buildContext } from './buildContext.js';
import { generateResponse } from './generateResponse.js';

const query = 'when was Samuel Harris Gibstine Altman born and where and to which company ceo he was and tell me about his business carreer';
const [embeddings] = await createEmbeddings([query]);
const releveantChunks = await retrieveChuncks(embeddings);
const context = buildContext(releveantChunks)
// console.log(context);

const response = await generateResponse(query, context);
console.log('response :', response)