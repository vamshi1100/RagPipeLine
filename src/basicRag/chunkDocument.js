// export function chunkDocument(text) {
//     // console.log(text.split("\n\n"))
//     return text.split("\n\n")
// }


export function chunkDocument(text) {
    return text
        .split(/\r?\n\s*\r?\n/)
        .map(chunk => chunk.trim())
        .filter(chunk => chunk.length > 0);
}
