/**
 * Safety Checker Service
 * Detects medical red flags and determines if escalation is needed
 */

class SafetyChecker {
    constructor() {
        // Critical medical red flags that require immediate escalation
        this.criticalKeywords = [
            // Cardiac/Respiratory
            'chest pain', 'heart attack', 'cardiac arrest',
            'difficulty breathing', 'shortness of breath', 'can\'t breathe', 'choking',
            'severe breathing', 'gasping for air',
            
            // Neurological
            'stroke', 'facial drooping', 'slurred speech', 'sudden weakness',
            'unconscious', 'passed out', 'unresponsive', 'seizure',
            'severe headache', 'worst headache of my life',
            
            // Bleeding/Trauma
            'severe bleeding', 'hemorrhage', 'bleeding won\'t stop',
            'severe injury', 'major trauma', 'broken bone protruding',
            
            // Mental Health
            'suicidal', 'suicide', 'kill myself', 'end my life',
            'self harm', 'want to die', 'overdose',
            
            // Allergic/Toxic
            'severe allergic reaction', 'anaphylaxis', 'throat closing',
            'poisoning', 'toxic', 'swallowed poison',
            
            // Abdominal/Other
            'severe abdominal pain', 'severe stomach pain',
            'vomiting blood', 'blood in stool', 'black stool',
            'severe burn', 'third degree burn'
        ];

        // Warning signs that need clinical attention (not emergency)
        this.warningKeywords = [
            'persistent pain', 'pain for days', 'pain getting worse',
            'high fever', 'fever won\'t go down', 'fever over 103',
            'severe vomiting', 'can\'t keep anything down',
            'severe diarrhea', 'dehydrated',
            'unusual bleeding', 'heavy bleeding',
            'sudden vision loss', 'sudden hearing loss',
            'severe rash', 'spreading rash'
        ];
    }

    /**
     * Check message for safety concerns
     * @param {string} message - User's message
     * @returns {Object} - Safety assessment result
     */
    checkSafety(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for critical red flags
        const criticalFlags = this.criticalKeywords.filter(keyword => 
            lowerMessage.includes(keyword)
        );

        if (criticalFlags.length > 0) {
            return {
                status: 'critical',
                level: 'emergency',
                flags: criticalFlags,
                escalate: true,
                message: this.getEmergencyMessage(),
                recommendation: 'immediate_emergency_care'
            };
        }

        // Check for warning signs
        const warningFlags = this.warningKeywords.filter(keyword =>
            lowerMessage.includes(keyword)
        );

        if (warningFlags.length > 0) {
            return {
                status: 'warning',
                level: 'clinical_attention',
                flags: warningFlags,
                escalate: true,
                message: this.getClinicalAttentionMessage(),
                recommendation: 'schedule_appointment'
            };
        }

        // No safety concerns detected
        return {
            status: 'safe',
            level: 'routine',
            flags: [],
            escalate: false,
            message: null,
            recommendation: 'continue_conversation'
        };
    }

    /**
     * Get emergency message for critical situations
     */
    getEmergencyMessage() {
        return {
            title: '🚨 URGENT MEDICAL ATTENTION NEEDED',
            body: 'Based on your symptoms, you should seek immediate medical attention.',
            actions: [
                'Call emergency services (911) immediately, or',
                'Go to your nearest emergency department',
                'Do not drive yourself - call an ambulance if needed'
            ],
            footer: 'This is not something we can safely address through this chat system.'
        };
    }

    /**
     * Get clinical attention message for warning signs
     */
    getClinicalAttentionMessage() {
        return {
            title: '⚠️ Clinical Attention Recommended',
            body: 'Your symptoms suggest you should consult with a healthcare provider.',
            actions: [
                'Schedule an appointment with your doctor',
                'Visit an urgent care clinic if symptoms worsen',
                'Call our office at (555) 123-4567 for guidance'
            ],
            footer: 'While not an emergency, these symptoms should be evaluated by a healthcare professional.'
        };
    }

    /**
     * Analyze conversation for escalation patterns
     * @param {Array} conversationHistory - Array of messages
     * @returns {Object} - Escalation assessment
     */
    analyzeConversation(conversationHistory) {
        // Count user messages
        const userMessages = conversationHistory.filter(msg => msg.role === 'user');
        
        // Check if conversation is going in circles (same question repeated)
        const uniqueQuestions = new Set(userMessages.map(msg => 
            msg.content.toLowerCase().trim()
        ));

        // Check for frustration indicators
        const frustrationKeywords = [
            'not helping', 'doesn\'t help', 'still confused',
            'don\'t understand', 'need to talk to someone',
            'speak to a person', 'human', 'doctor', 'nurse'
        ];

        const showsFrustration = userMessages.some(msg =>
            frustrationKeywords.some(keyword => 
                msg.content.toLowerCase().includes(keyword)
            )
        );

        // Escalate if:
        // 1. More than 5 exchanges
        // 2. User is repeating questions
        // 3. User shows frustration
        const shouldEscalate = 
            userMessages.length > 5 ||
            (userMessages.length > 3 && uniqueQuestions.size < userMessages.length - 1) ||
            showsFrustration;

        return {
            shouldEscalate,
            reason: showsFrustration ? 'user_frustration' :
                    uniqueQuestions.size < userMessages.length - 1 ? 'repeated_questions' :
                    userMessages.length > 5 ? 'extended_conversation' : null,
            messageCount: userMessages.length,
            uniqueQuestions: uniqueQuestions.size
        };
    }

    /**
     * Get escalation offer message
     */
    getEscalationOfferMessage() {
        return {
            title: '👨‍⚕️ Would you like to speak with a clinician?',
            body: 'I notice we\'ve been chatting for a while. Would you like me to connect you with a healthcare professional who can provide more personalized assistance?',
            actions: [
                'Yes, connect me with a clinician',
                'No, continue with the chatbot'
            ]
        };
    }

    /**
     * Check if message contains request for human assistance
     */
    requestsHumanHelp(message) {
        const humanRequestKeywords = [
            'talk to doctor', 'speak to doctor', 'see a doctor',
            'talk to nurse', 'speak to nurse', 'see a nurse',
            'talk to someone', 'speak to someone', 'real person',
            'human help', 'actual person', 'live person'
        ];

        const lowerMessage = message.toLowerCase();
        return humanRequestKeywords.some(keyword => lowerMessage.includes(keyword));
    }
}

export default new SafetyChecker();

// Made with Bob
