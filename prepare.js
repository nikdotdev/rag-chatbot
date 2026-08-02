import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export async function indexTheDocument(filePath) {
    const loader = new PDFLoader(filePath, {
        splitPages: false,
    });
    const doc = await loader.load();
    console.log("Document loaded successfully:", doc[0].metadata);
}  