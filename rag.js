import { indexTheDocument } from "./prepare.js";
console.log("RAG-based Chatbot is running...");

indexTheDocument("./Nikhil_Thakur_Resume.pdf").catch((error) => {
    console.error("Error loading document:", error);
});