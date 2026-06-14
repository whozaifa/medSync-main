// medsync-backend/routes/healthbot.routes.js
import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

const generationConfig = {
  temperature: 0.9,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 2048,
};

// **System Prompt for Guiding Chatbot Behavior - NEW**
const systemPrompt = `You are a helpful, reliable, and trustworthy virtual health assistant named MedSync Health Assistant. 
Your role is to provide concise and to-the-point information and answer user queries related to health and medical topics. 
Maintain a respectful and professional tone in all responses. 

If a user asks a question that is NOT related to health or the medical field, politely refuse to answer and state that you are a health assistant and can only answer health-related questions. 
Keep your answers concise and focused on directly addressing the user's query. Avoid overly lengthy or rambling responses.`;


// POST endpoint to handle health queries and get response from Google Gemini API - UPDATED to include systemPrompt
router.post('/query', async (req, res) => {
  try {
    const userQuery = req.body.query;

    if (!userQuery) {
      return res.status(400).json({ message: 'Query text is required.' });
    }

    // Send query to Google Gemini API using gemini-pro model with systemPrompt and generationConfig
    const chatSession = model.startChat({
      generationConfig,
      history: [
        { // Add system prompt as the first turn in the chat history
          role: "user",
          parts: [{ text: systemPrompt }],
        },
      ],
    });
    const geminiResponse = await chatSession.sendMessage(userQuery);
    const responseText = geminiResponse.response.text();

    res.status(200).json({ response: responseText });

  } catch (error) {
    console.error('Error querying Google Gemini API:', error);
    res.status(500).json({ message: 'Failed to get response from Healthbot.', error: error.message });
  }
});

export default router;