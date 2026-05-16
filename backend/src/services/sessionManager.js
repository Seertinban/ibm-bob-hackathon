import { v4 as uuidv4 } from 'uuid';

/**
 * Session Manager
 * Manages user sessions and conversation history
 */

class SessionManager {
    constructor() {
        this.sessions = new Map();
        this.sessionTimeout = parseInt(process.env.SESSION_TIMEOUT_MS) || 1800000; // 30 minutes default
        
        // Clean up expired sessions every 5 minutes
        setInterval(() => this.cleanupExpiredSessions(), 300000);
    }

    /**
     * Create a new session
     * @returns {string} - Session ID
     */
    createSession() {
        const sessionId = uuidv4();
        const session = {
            id: sessionId,
            createdAt: Date.now(),
            lastActivity: Date.now(),
            conversationHistory: [],
            category: null,
            escalated: false,
            escalationReason: null,
            metadata: {}
        };

        this.sessions.set(sessionId, session);
        console.log(`Created new session: ${sessionId}`);
        
        return sessionId;
    }

    /**
     * Get session by ID
     * @param {string} sessionId - Session ID
     * @returns {Object|null} - Session object or null if not found
     */
    getSession(sessionId) {
        const session = this.sessions.get(sessionId);
        
        if (!session) {
            return null;
        }

        // Check if session has expired
        if (Date.now() - session.lastActivity > this.sessionTimeout) {
            this.deleteSession(sessionId);
            return null;
        }

        // Update last activity
        session.lastActivity = Date.now();
        return session;
    }

    /**
     * Update session data
     * @param {string} sessionId - Session ID
     * @param {Object} updates - Updates to apply
     */
    updateSession(sessionId, updates) {
        const session = this.getSession(sessionId);
        
        if (!session) {
            throw new Error('Session not found');
        }

        Object.assign(session, updates);
        session.lastActivity = Date.now();
        
        this.sessions.set(sessionId, session);
    }

    /**
     * Add message to conversation history
     * @param {string} sessionId - Session ID
     * @param {string} role - Message role (user/assistant)
     * @param {string} content - Message content
     */
    addMessage(sessionId, role, content) {
        const session = this.getSession(sessionId);
        
        if (!session) {
            throw new Error('Session not found');
        }

        session.conversationHistory.push({
            role,
            content,
            timestamp: Date.now()
        });

        session.lastActivity = Date.now();
        this.sessions.set(sessionId, session);
    }

    /**
     * Get conversation history
     * @param {string} sessionId - Session ID
     * @returns {Array} - Conversation history
     */
    getConversationHistory(sessionId) {
        const session = this.getSession(sessionId);
        return session ? session.conversationHistory : [];
    }

    /**
     * Set category for session
     * @param {string} sessionId - Session ID
     * @param {string} category - Category (admin/medication/symptom)
     */
    setCategory(sessionId, category) {
        this.updateSession(sessionId, { category });
    }

    /**
     * Mark session as escalated
     * @param {string} sessionId - Session ID
     * @param {string} reason - Escalation reason
     */
    escalateSession(sessionId, reason) {
        this.updateSession(sessionId, {
            escalated: true,
            escalationReason: reason,
            escalatedAt: Date.now()
        });
    }

    /**
     * Get escalated sessions
     * @returns {Array} - Array of escalated sessions
     */
    getEscalatedSessions() {
        const escalated = [];
        
        for (const [sessionId, session] of this.sessions.entries()) {
            if (session.escalated) {
                escalated.push({
                    sessionId,
                    escalationReason: session.escalationReason,
                    escalatedAt: session.escalatedAt,
                    conversationHistory: session.conversationHistory,
                    category: session.category
                });
            }
        }

        return escalated.sort((a, b) => b.escalatedAt - a.escalatedAt);
    }

    /**
     * Delete session
     * @param {string} sessionId - Session ID
     */
    deleteSession(sessionId) {
        this.sessions.delete(sessionId);
        console.log(`Deleted session: ${sessionId}`);
    }

    /**
     * Clean up expired sessions
     */
    cleanupExpiredSessions() {
        const now = Date.now();
        let cleanedCount = 0;

        for (const [sessionId, session] of this.sessions.entries()) {
            if (now - session.lastActivity > this.sessionTimeout) {
                this.sessions.delete(sessionId);
                cleanedCount++;
            }
        }

        if (cleanedCount > 0) {
            console.log(`Cleaned up ${cleanedCount} expired sessions`);
        }
    }

    /**
     * Get session statistics
     * @returns {Object} - Session statistics
     */
    getStats() {
        const now = Date.now();
        let activeCount = 0;
        let escalatedCount = 0;

        for (const session of this.sessions.values()) {
            if (now - session.lastActivity <= this.sessionTimeout) {
                activeCount++;
            }
            if (session.escalated) {
                escalatedCount++;
            }
        }

        return {
            total: this.sessions.size,
            active: activeCount,
            escalated: escalatedCount,
            expired: this.sessions.size - activeCount
        };
    }

    /**
     * Export session data (for clinician handoff)
     * @param {string} sessionId - Session ID
     * @returns {Object} - Formatted session data
     */
    exportSession(sessionId) {
        const session = this.getSession(sessionId);
        
        if (!session) {
            throw new Error('Session not found');
        }

        return {
            sessionId: session.id,
            category: session.category,
            startTime: new Date(session.createdAt).toISOString(),
            duration: Math.round((Date.now() - session.createdAt) / 1000 / 60), // minutes
            messageCount: session.conversationHistory.length,
            escalated: session.escalated,
            escalationReason: session.escalationReason,
            conversationHistory: session.conversationHistory.map(msg => ({
                role: msg.role,
                content: msg.content,
                time: new Date(msg.timestamp).toISOString()
            }))
        };
    }
}

export default new SessionManager();

// Made with Bob
