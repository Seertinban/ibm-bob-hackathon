import express from 'express';
import clinicalAIService from '../services/clinicalAIService.js';
import safetyChecker from '../services/safetyChecker.js';
import sessionManager from '../services/sessionManager.js';

const router = express.Router();

/**
 * POST /api/chat
 * Main chat endpoint - processes user messages and returns AI responses
 */
router.post('/', async (req, res) => {
    try {
        const { message, diagnosis, sessionId } = req.body;

        // Validate input
        if (!message || typeof message !== 'string') {
            return res.status(400).json({
                error: 'Message is required and must be a string'
            });
        }

        // Get or create session
        let session;
        let currentSessionId = sessionId;

        if (!sessionId || !sessionManager.getSession(sessionId)) {
            currentSessionId = sessionManager.createSession();
            session = sessionManager.getSession(currentSessionId);
        } else {
            session = sessionManager.getSession(sessionId);
        }

        // Store diagnosis in session if provided
        if (diagnosis) {
            session.diagnosis = diagnosis;
        }

        // Add user message to history
        sessionManager.addMessage(currentSessionId, 'user', message);

        // Check for safety concerns FIRST
        const safetyCheck = safetyChecker.checkSafety(message);

        if (safetyCheck.escalate) {
            // Mark session as escalated
            sessionManager.escalateSession(currentSessionId, safetyCheck.level);

            return res.json({
                sessionId: currentSessionId,
                response: null,
                safetyStatus: safetyCheck.status,
                escalationRequired: true,
                escalationMessage: safetyCheck.message,
                conversationHistory: session.conversationHistory
            });
        }

        // Check if user is requesting human help
        if (safetyChecker.requestsHumanHelp(message)) {
            sessionManager.escalateSession(currentSessionId, 'user_requested_human');

            return res.json({
                sessionId: currentSessionId,
                response: "I understand you'd like to speak with a healthcare professional. Let me connect you with our clinical team. They'll have access to our full conversation and can provide personalized assistance.",
                safetyStatus: 'safe',
                escalationRequired: true,
                escalationMessage: safetyChecker.getEscalationOfferMessage(),
                conversationHistory: session.conversationHistory
            });
        }

        // Check conversation patterns for potential escalation
        const conversationAnalysis = safetyChecker.analyzeConversation(session.conversationHistory);
        
        if (conversationAnalysis.shouldEscalate) {
            return res.json({
                sessionId: currentSessionId,
                response: null,
                safetyStatus: 'safe',
                escalationOffered: true,
                escalationMessage: safetyChecker.getEscalationOfferMessage(),
                conversationHistory: session.conversationHistory
            });
        }

        // Generate AI response using Clinical AI Service
        const aiResponse = await clinicalAIService.generateResponse(
            message,
            session.diagnosis,
            session.conversationHistory
        );

        // Add AI response to history
        sessionManager.addMessage(currentSessionId, 'assistant', aiResponse);

        // Add medical disclaimer
        const disclaimer = "⚠️ Medical Disclaimer: This information is for educational purposes only and does not replace professional medical advice. If you experience severe symptoms or have urgent concerns, please seek immediate medical attention.";

        // Return response
        res.json({
            sessionId: currentSessionId,
            response: aiResponse,
            disclaimer: disclaimer,
            safetyStatus: 'safe',
            escalationRequired: false,
            messageCount: session.conversationHistory.length
        });

    } catch (error) {
        console.error('Chat endpoint error:', error);
        res.status(500).json({
            error: 'An error occurred processing your message',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

/**
 * POST /api/chat/appointment
 * Process appointment audio recording
 */
router.post('/appointment', async (req, res) => {
    try {
        const { audioData, sessionId } = req.body;

        if (!audioData) {
            return res.status(400).json({
                error: 'Audio data is required'
            });
        }

        // Process audio with Clinical AI Service
        const result = await clinicalAIService.processAppointmentAudio(audioData);

        // Store diagnosis in session if provided
        if (sessionId) {
            const session = sessionManager.getSession(sessionId);
            if (session) {
                session.diagnosis = result.diagnosis;
            }
        }

        res.json({
            success: true,
            transcript: result.transcript,
            clinicalNote: result.clinicalNote,
            diagnosis: result.diagnosis,
            message: 'Appointment processed successfully'
        });

    } catch (error) {
        console.error('Appointment processing error:', error);
        res.status(500).json({
            error: 'Failed to process appointment audio',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

/**
 * POST /api/chat/symptom
 * Analyze symptom image
 */
router.post('/symptom', async (req, res) => {
    try {
        const { imageData } = req.body;

        if (!imageData) {
            return res.status(400).json({
                error: 'Image data is required'
            });
        }

        // Analyze image with Clinical AI Service
        const analysis = await clinicalAIService.analyzeSymptomImage(imageData);

        res.json({
            success: true,
            analysis: analysis.analysis,
            severity: analysis.severity,
            recommendations: analysis.recommendations,
            confidence: analysis.confidence
        });

    } catch (error) {
        console.error('Symptom analysis error:', error);
        res.status(500).json({
            error: 'Failed to analyze symptom image',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

/**
 * POST /api/chat/session
 * Create a new session
 */
router.post('/session', (req, res) => {
    try {
        const sessionId = sessionManager.createSession();
        
        res.json({
            sessionId,
            message: 'Session created successfully'
        });
    } catch (error) {
        console.error('Session creation error:', error);
        res.status(500).json({
            error: 'Failed to create session'
        });
    }
});

/**
 * GET /api/chat/session/:sessionId
 * Get session details
 */
router.get('/session/:sessionId', (req, res) => {
    try {
        const { sessionId } = req.params;
        const session = sessionManager.getSession(sessionId);

        if (!session) {
            return res.status(404).json({
                error: 'Session not found or expired'
            });
        }

        res.json({
            sessionId: session.id,
            diagnosis: session.diagnosis,
            messageCount: session.conversationHistory.length,
            escalated: session.escalated,
            conversationHistory: session.conversationHistory
        });
    } catch (error) {
        console.error('Get session error:', error);
        res.status(500).json({
            error: 'Failed to retrieve session'
        });
    }
});

/**
 * POST /api/chat/escalate
 * Manually escalate a session
 */
router.post('/escalate', (req, res) => {
    try {
        const { sessionId, reason } = req.body;

        if (!sessionId) {
            return res.status(400).json({
                error: 'Session ID is required'
            });
        }

        const session = sessionManager.getSession(sessionId);
        
        if (!session) {
            return res.status(404).json({
                error: 'Session not found'
            });
        }

        sessionManager.escalateSession(sessionId, reason || 'user_requested');

        res.json({
            message: 'Session escalated successfully',
            sessionData: sessionManager.exportSession(sessionId)
        });
    } catch (error) {
        console.error('Escalation error:', error);
        res.status(500).json({
            error: 'Failed to escalate session'
        });
    }
});

/**
 * GET /api/chat/escalated
 * Get all escalated sessions (for clinician dashboard)
 */
router.get('/escalated', (req, res) => {
    try {
        const escalatedSessions = sessionManager.getEscalatedSessions();
        
        res.json({
            count: escalatedSessions.length,
            sessions: escalatedSessions
        });
    } catch (error) {
        console.error('Get escalated sessions error:', error);
        res.status(500).json({
            error: 'Failed to retrieve escalated sessions'
        });
    }
});

/**
 * GET /api/chat/stats
 * Get session statistics
 */
router.get('/stats', (req, res) => {
    try {
        const stats = sessionManager.getStats();
        const aiStatus = clinicalAIService.getStatus();
        
        res.json({
            sessions: stats,
            clinicalAI: aiStatus,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            error: 'Failed to retrieve statistics'
        });
    }
});

export default router;

// Made with Bob
