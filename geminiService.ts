
import { GoogleGenAI, Type } from "@google/genai";
import { BugReport } from "./types";

const BUG_REPORT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A concise, professional bug title." },
    summary: { type: Type.STRING, description: "A high-level overview of what's wrong." },
    detectedIssues: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of specific visual or functional anomalies found in the screenshot."
    },
    reproductionSteps: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Step-by-step instructions to replicate the issue." 
    },
    expectedBehavior: { type: Type.STRING, description: "What the UI should look like or do." },
    actualBehavior: { type: Type.STRING, description: "What the UI actually looks like or does in the image." },
    severity: { 
      type: Type.STRING, 
      enum: ["Low", "Medium", "High", "Critical"],
      description: "Impact of the bug on the user experience." 
    },
    category: { 
      type: Type.STRING, 
      enum: ["UI", "UX", "Functional", "Accessibility"],
      description: "Primary classification of the bug." 
    },
    suggestedFix: { type: Type.STRING, description: "Technical or design suggestion to fix the issue." }
  },
  required: [
    "title", "summary", "detectedIssues", "reproductionSteps", 
    "expectedBehavior", "actualBehavior", "severity", "category", "suggestedFix"
  ],
  propertyOrdering: [
    "title", "category", "severity", "summary", "detectedIssues", 
    "reproductionSteps", "expectedBehavior", "actualBehavior", "suggestedFix"
  ]
};

export async function analyzeScreenshot(base64Image: string): Promise<BugReport> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are an expert QA Engineer and UI/UX Specialist. 
    Analyze the provided screenshot of a web or mobile application.
    Identify any visual bugs, layout inconsistencies, alignment issues, broken UI elements, 
    or poor user experience choices. 
    
    Return a detailed bug report in JSON format.
    If no obvious bugs are found, provide a "Heuristic Evaluation" style report on potential UI/UX improvements.
  `;

  const imagePart = {
    inlineData: {
      mimeType: "image/png",
      data: base64Image.split(',')[1] || base64Image
    }
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: BUG_REPORT_SCHEMA,
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as BugReport;
}
