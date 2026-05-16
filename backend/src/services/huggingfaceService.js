import { HfInference } from '@huggingface/inference';
import dotenv from 'dotenv';

dotenv.config();

class HuggingFaceService {
    constructor() {
        this.hf = new HfInference(process.env.HUGGINGFACE_API_KEY);
        this.model = process.env.HUGGINGFACE_MODEL || 'epfl-llm/meditron-7b';
        this.maxTokens = 500;
        this.temperature = 0.7;
    }

    /**
     * Generate a response using the medical LLM
     * @param {string} prompt - The user's question
     * @param {string} category - The selected category (admin, medication, symptom)
     * @param {Array} conversationHistory - Previous messages in the conversation
     * @returns {Promise<string>} - The AI-generated response
     */
    async generateResponse(prompt, category, conversationHistory = []) {
        try {
            // Build context-aware prompt
            const systemPrompt = this.buildSystemPrompt(category);
            const fullPrompt = this.buildFullPrompt(systemPrompt, prompt, conversationHistory);

            console.log('Sending request to Hugging Face:', {
                model: this.model,
                promptLength: fullPrompt.length
            });

            // Call Hugging Face Inference API
            const response = await this.hf.textGeneration({
                model: this.model,
                inputs: fullPrompt,
                parameters: {
                    max_new_tokens: this.maxTokens,
                    temperature: this.temperature,
                    top_p: 0.95,
                    repetition_penalty: 1.2,
                    return_full_text: false
                }
            });

            // Extract and clean the response
            let generatedText = response.generated_text || '';
            generatedText = this.cleanResponse(generatedText);

            console.log('Received response from Hugging Face');

            return generatedText;

        } catch (error) {
            console.error('Hugging Face API Error:', error);
            
            // Fallback to template-based response if API fails
            return this.getFallbackResponse(category, prompt);
        }
    }

    /**
     * Build system prompt based on category
     */
    buildSystemPrompt(category) {
        const prompts = {
            admin: `You are a helpful healthcare administrative assistant. Provide clear, concise information about clinic operations, appointments, and administrative procedures. Keep responses professional and factual.`,
            
            medication: `You are a knowledgeable medication information assistant. Provide general guidance about medications, dosing, and common side effects. Always remind users to consult their pharmacist or doctor for personalized advice. Never diagnose or prescribe.`,
            
            symptom: `You are a health education assistant. Explain medical terms, lab results, and common symptoms in simple language. Provide educational information only. Always advise users to consult healthcare providers for medical concerns.`
        };

        return prompts[category] || prompts.symptom;
    }

    /**
     * Build full prompt with context
     */
    buildFullPrompt(systemPrompt, userPrompt, conversationHistory) {
        let prompt = `${systemPrompt}\n\n`;

        // Add conversation history (last 3 exchanges for context)
        const recentHistory = conversationHistory.slice(-6); // Last 3 Q&A pairs
        if (recentHistory.length > 0) {
            prompt += "Previous conversation:\n";
            recentHistory.forEach(msg => {
                if (msg.role === 'user') {
                    prompt += `Patient: ${msg.content}\n`;
                } else if (msg.role === 'assistant') {
                    prompt += `Assistant: ${msg.content}\n`;
                }
            });
            prompt += "\n";
        }

        // Add current question
        prompt += `Patient: ${userPrompt}\nAssistant:`;

        return prompt;
    }

    /**
     * Clean and format the AI response
     */
    cleanResponse(text) {
        // Remove any unwanted prefixes or suffixes
        text = text.trim();
        
        // Remove "Assistant:" prefix if present
        text = text.replace(/^Assistant:\s*/i, '');
        
        // Remove incomplete sentences at the end
        const sentences = text.split(/[.!?]+/);
        if (sentences.length > 1 && sentences[sentences.length - 1].trim().length < 10) {
            sentences.pop();
            text = sentences.join('. ') + '.';
        }

        // Ensure response isn't too long
        if (text.length > 800) {
            text = text.substring(0, 800);
            const lastPeriod = text.lastIndexOf('.');
            if (lastPeriod > 600) {
                text = text.substring(0, lastPeriod + 1);
            }
        }

        return text;
    }

    /**
     * Fallback responses if API fails
     */
    getFallbackResponse(category, prompt) {
        const fallbacks = {
            admin: "I apologize, but I'm having trouble connecting to our AI service right now. For administrative questions, please call our office at (555) 123-4567 or visit our website. Our staff will be happy to assist you.",
            
            medication: "I apologize, but I'm having trouble connecting to our AI service right now. For medication questions, please consult your pharmacist or healthcare provider. They can provide personalized advice based on your medical history.",
            
            symptom: "I apologize, but I'm having trouble connecting to our AI service right now. For health concerns, please consult with your healthcare provider who can evaluate your individual situation and provide personalized guidance."
        };

        return fallbacks[category] || fallbacks.symptom;
    }

    /**
     * Check if the service is properly configured
     */
    isConfigured() {
        return !!process.env.HUGGINGFACE_API_KEY;
    }

    /**
     * Get service status
     */
    getStatus() {
        return {
            configured: this.isConfigured(),
            model: this.model,
            apiKeyPresent: !!process.env.HUGGINGFACE_API_KEY
        };
    }
}

export default new HuggingFaceService();

// Made with Bob
