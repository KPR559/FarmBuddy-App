import Constants from 'expo-constants';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || Constants.expoConfig?.extra?.geminiApiKey || '';

const mockResponses = [
  "For healthy wheat crops, ensure proper irrigation during the flowering stage. Apply nitrogen-rich fertilizer after each irrigation. Monitor for aphids and rust disease regularly.",
  "To control pests naturally, use neem oil spray mixed with mild liquid soap. Apply early morning or late evening. Introduce beneficial insects like ladybugs to your farm.",
  "Current market trends show wheat at ₹2,150/quintal in Ludhiana mandi. Prices are expected to remain stable this month due to good supply.",
  "PM-KISAN scheme provides ₹6,000 per year to eligible farmers in three installments. Visit your nearest CSC center or PM-KISAN portal to check status.",
  "Your soil needs more organic matter. Add compost or green manure before the next sowing season. Consider vermicomposting for sustainable soil health.",
  "For cotton crops, maintain 4-5 feet row spacing. Apply boron and zinc supplements during flowering. Watch for pink bollworm in the early stages.",
  "Rainfall expected in the coming days. Delay irrigation and consider covering harvested produce. Drain excess water from fields.",
  "Use drip irrigation for water conservation. It reduces water usage by 40% and improves crop yield. Set up system before the dry season begins.",
  "For vegetable farming, raised beds improve drainage and root growth. Apply mulch to retain moisture and control weeds naturally.",
  "The Kisan Credit Card (KCC) offers up to ₹3 lakh credit at 4% interest. Apply at your nearest bank with land records and Aadhaar card.",
];

const getAIResponse = async (userMessage, context = '') => {
  if (API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt = `You are FarmBuddy, an expert agricultural AI assistant for farmers in India.
Provide helpful, accurate, and practical farming advice in simple language.

Context: You are helping farmers with crop management, pest control, market prices, government schemes, and general farming questions.

User Question: ${userMessage}

Additional Context: ${context}

Provide a helpful response in a conversational tone. Include specific actionable advice when possible.
Keep responses concise but informative (2-3 paragraphs max).`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API Error:', error);
      return fallbackResponse(userMessage);
    }
  }

  return fallbackResponse(userMessage);
};

const fallbackResponse = (userMessage) => {
  const lowerQuery = userMessage.toLowerCase();

  if (lowerQuery.includes('pest') || lowerQuery.includes('insect') || lowerQuery.includes('bug') || lowerQuery.includes('कीट')) {
    return mockResponses[1];
  }
  if (lowerQuery.includes('wheat') || lowerQuery.includes('price') || lowerQuery.includes('market') || lowerQuery.includes('भाव') || lowerQuery.includes('मंडी')) {
    return mockResponses[2];
  }
  if (lowerQuery.includes('scheme') || lowerQuery.includes('kisan') || lowerQuery.includes('pm') || lowerQuery.includes('योजना') || lowerQuery.includes('sarkari')) {
    return mockResponses[3];
  }
  if (lowerQuery.includes('soil') || lowerQuery.includes('मिट्टी') || lowerQuery.includes('fertilizer') || lowerQuery.includes('उर्वरक')) {
    return mockResponses[4];
  }
  if (lowerQuery.includes('rain') || lowerQuery.includes('weather') || lowerQuery.includes('मौसम') || lowerQuery.includes('बारिश')) {
    return mockResponses[6];
  }
  if (lowerQuery.includes('water') || lowerQuery.includes('irrigation') || lowerQuery.includes('सिंचाई') || lowerQuery.includes('पानी')) {
    return mockResponses[7];
  }
  if (lowerQuery.includes('cotton') || lowerQuery.includes('कपास')) {
    return mockResponses[5];
  }
  if (lowerQuery.includes('vegetable') || lowerQuery.includes('सब्जी')) {
    return mockResponses[8];
  }
  if (lowerQuery.includes('credit') || lowerQuery.includes('kcc') || lowerQuery.includes('loan') || lowerQuery.includes('कर्ज')) {
    return mockResponses[9];
  }
  if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('नमस्ते')) {
    return "Hello! I am FarmBuddy, your farming assistant. I can help you with:\n\n🌾 Crop management and planning\n🐛 Pest and disease control\n💰 Market prices and trends\n🌦️ Weather-based farming advice\n🏛️ Government schemes and subsidies\n\nWhat would you like to know about?";
  }

  return mockResponses[Math.floor(Math.random() * mockResponses.length)];
};

const getContextualResponse = async (userMessage, imageAnalysis = null, currentLocation = null) => {
  let context = '';

  if (imageAnalysis) {
    context += `Image Analysis Results: ${JSON.stringify(imageAnalysis)}. `;
  }
  if (currentLocation) {
    context += `User Location: ${currentLocation}. `;
  }
  context += 'Provide location-specific and season-appropriate advice for Indian farming conditions.';

  return getAIResponse(userMessage, context);
};

export { getAIResponse, getContextualResponse };
