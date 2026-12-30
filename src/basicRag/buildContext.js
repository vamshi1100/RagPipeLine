export function buildContext(chunks) {
    return chunks.map((chunk) => {
        const { text, filePath, paragrapIndex } = chunk.payload;
        return `File:${filePath}-Paragraph ${paragrapIndex}-'${text}'`;
    }).join('\n\n')
}