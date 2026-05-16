import dotenv from 'dotenv';
import medicalNLPService from './medicalNLPService.js';

dotenv.config();

class ClinicalAIService {
    constructor() {
        this.maxTokens = 500;
        this.temperature = 0.7;
    }

    /**
     * Generate a response for post-appointment care
     * @param {string} prompt - The user's question
     * @param {Object} diagnosis - The patient's diagnosis data
     * @param {Array} conversationHistory - Previous messages in the conversation
     * @returns {Promise<string>} - The AI-generated response
     */
    async generateResponse(prompt, diagnosis, conversationHistory = []) {
        try {
            console.log('Generating Clinical AI response');

            // Build context-aware response based on diagnosis
            const response = this.buildContextualResponse(prompt, diagnosis, conversationHistory);

            console.log('Clinical AI response generated');

            return response;

        } catch (error) {
            console.error('Clinical AI Error:', error);
            return this.getFallbackResponse(prompt);
        }
    }

    /**
     * Process appointment audio using Medical NLP Service
     * @param {Buffer} audioData - The audio file data
     * @returns {Promise<Object>} - Transcript, clinical note, and diagnosis
     */
    async processAppointmentAudio(audioData) {
        try {
            console.log('Processing appointment audio with Medical NLP Service...');

            // Use Medical NLP Service for complete processing
            const result = await medicalNLPService.processAppointment(audioData);

            console.log('Appointment processing complete');
            console.log('Extracted diagnosis:', result.diagnosis.diagnosis.condition);
            console.log('Medications:', result.diagnosis.medications.length);
            console.log('Tasks:', result.diagnosis.tasks.length);

            return result;

        } catch (error) {
            console.error('Audio processing error:', error);
            throw new Error('Failed to process appointment audio');
        }
    }

    /**
     * Analyze symptom image (placeholder for IBM Watson Visual Recognition)
     * @param {Buffer} imageData - The image file data
     * @returns {Promise<Object>} - Analysis results
     */
    async analyzeSymptomImage(imageData) {
        try {
            console.log('Analyzing symptom image with AI (simulated)');

            // Simulate image analysis
            return {
                analysis: 'The image shows mild inflammation. Continue with prescribed treatment.',
                severity: 'mild',
                recommendations: [
                    'Continue current medication',
                    'Monitor for changes',
                    'Contact doctor if symptoms worsen'
                ],
                confidence: 0.85
            };

        } catch (error) {
            console.error('Image analysis error:', error);
            throw new Error('Failed to analyze symptom image');
        }
    }

    /**
     * Build contextual response based on diagnosis
     */
    buildContextualResponse(prompt, diagnosis, conversationHistory) {
        const lowerPrompt = prompt.toLowerCase();

        // Medication questions
        if (lowerPrompt.includes('medication') || lowerPrompt.includes('medicine') || lowerPrompt.includes('drug')) {
            if (lowerPrompt.includes('when') || lowerPrompt.includes('time')) {
                return this.getMedicationScheduleResponse(diagnosis);
            }
            if (lowerPrompt.includes('miss') || lowerPrompt.includes('forgot')) {
                return this.getMissedDoseResponse();
            }
            return this.getMedicationInfoResponse(diagnosis);
        }

        // Diagnosis questions
        if (lowerPrompt.includes('diagnosis') || lowerPrompt.includes('condition') || 
            (diagnosis && lowerPrompt.includes(diagnosis.diagnosis.condition.toLowerCase()))) {
            return this.getDiagnosisResponse(diagnosis);
        }

        // Follow-up questions
        if (lowerPrompt.includes('follow') || lowerPrompt.includes('appointment') || lowerPrompt.includes('next visit')) {
            return this.getFollowUpResponse(diagnosis);
        }

        // Task questions
        if (lowerPrompt.includes('task') || lowerPrompt.includes('do') || lowerPrompt.includes('care')) {
            return this.getTaskResponse(diagnosis);
        }

        // Side effects
        if (lowerPrompt.includes('side effect') || lowerPrompt.includes('reaction')) {
            return this.getSideEffectResponse();
        }

        // General response
        return this.getGeneralResponse(prompt, diagnosis);
    }

    getMedicationScheduleResponse(diagnosis) {
        if (!diagnosis || !diagnosis.medications) {
            return "I don't have your medication information yet. Please upload your appointment recording first.";
        }

        let response = "Based on your treatment plan, you should take:<br><br>";
        diagnosis.medications.forEach(med => {
            response += `• <strong>${med.name} (${med.dosage})</strong>: ${med.frequency}`;
            if (med.instructions) {
                response += `, ${med.instructions}`;
            }
            response += `<br>`;
        });
        response += "<br>Set reminders to help you stay on schedule. Would you like me to help you schedule these?";
        return response;
    }

    getMissedDoseResponse() {
        return `If you miss a dose:<br><br>
            • Take it as soon as you remember<br>
            • If it's almost time for the next dose, skip the missed one<br>
            • Never double up on doses<br><br>
            If you're unsure, contact your pharmacist or doctor.`;
    }

    getMedicationInfoResponse(diagnosis) {
        if (!diagnosis || !diagnosis.medications) {
            return "I don't have your medication information yet. Please upload your appointment recording first.";
        }

        let response = "You're currently prescribed:<br><br>";
        diagnosis.medications.forEach(med => {
            response += `• <strong>${med.name}</strong> (${med.dosage}): ${med.frequency}`;
            if (med.instructions) {
                response += `, ${med.instructions}`;
            }
            response += `<br>`;
        });
        response += "<br>What specific questions do you have about your medications?";
        return response;
    }

    getDiagnosisResponse(diagnosis) {
        if (!diagnosis) {
            return "I don't have your diagnosis information yet. Please upload your appointment recording first.";
        }

        return `You've been diagnosed with <strong>${diagnosis.diagnosis.condition}</strong>. ${diagnosis.diagnosis.notes}<br><br>
            Your treatment includes medication and follow-up care. The condition is classified as ${diagnosis.diagnosis.severity}. 
            Is there anything specific about your diagnosis you'd like to understand better?`;
    }

    getFollowUpResponse(diagnosis) {
        if (!diagnosis || !diagnosis.followUp) {
            return "I don't have your follow-up appointment information yet. Please upload your appointment recording first.";
        }

        const followUpDate = new Date(diagnosis.followUp.date);
        return `Your follow-up appointment is scheduled for <strong>${followUpDate.toLocaleDateString('en-US', { 
            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        })}</strong>.<br><br>
            Purpose: ${diagnosis.followUp.reason}<br>
            Type: ${diagnosis.followUp.type}<br><br>
            Would you like me to send you a reminder closer to the date?`;
    }

    getTaskResponse(diagnosis) {
        if (!diagnosis || !diagnosis.tasks) {
            return "I don't have your care task information yet. Please upload your appointment recording first.";
        }

        let response = "Your care tasks include:<br><br>";
        diagnosis.tasks.forEach(task => {
            response += `• <strong>${task.task}</strong>: ${task.frequency} for ${task.duration}<br>`;
        });
        response += "<br>These are important for your recovery. Let me know if you need help tracking these!";
        return response;
    }

    getSideEffectResponse() {
        return `Common side effects to watch for include mild nausea, headache, or fatigue. These usually improve as your body adjusts.<br><br>
            <strong>Contact your doctor immediately if you experience:</strong><br>
            • Severe allergic reactions<br>
            • Difficulty breathing<br>
            • Severe pain or discomfort<br>
            • Any symptoms that concern you<br><br>
            Are you experiencing any specific symptoms?`;
    }

    getGeneralResponse(prompt, diagnosis) {
        if (!diagnosis) {
            return "Please upload your appointment recording first so I can provide personalized assistance based on your diagnosis.";
        }

        return `I understand you're asking about "${prompt}". Based on your diagnosis of ${diagnosis.diagnosis.condition}, 
            I can help you with:<br><br>
            • Medication schedules and instructions<br>
            • Understanding your diagnosis<br>
            • Follow-up appointment details<br>
            • Care tasks and activities<br>
            • Side effects and concerns<br><br>
            What would you like to know more about?`;
    }

    getFallbackResponse(prompt) {
        return "I apologize, but I'm having trouble processing your request. Please try rephrasing your question, or contact your healthcare provider for assistance.";
    }

    /**
     * Generate mock transcript (placeholder for real STT)
     */
    generateMockTranscript() {
        return `Doctor: Good morning. How are you feeling today?
Patient: Not great, doctor. I've been experiencing some unusual symptoms.
Doctor: I see. Based on your symptoms and test results, I'm diagnosing you with Ligma.
Patient: What does that mean?
Doctor: It's a moderate condition that we can manage with medication. I'm prescribing Medication A, 500mg twice daily with food for 14 days, and Medication B, 250mg once daily in the morning for 7 days.
Patient: Okay, what should I do at home?
Doctor: Rest and stay hydrated daily for the next week. Also, monitor your temperature twice daily. Let's schedule a follow-up in two weeks to check your progress.
Patient: Thank you, doctor.`;
    }

    /**
     * Generate clinical note from transcript
     */
    generateClinicalNote(transcript) {
        return {
            chiefComplaint: "Patient presents with unusual symptoms",
            assessment: "Diagnosed with Ligma - moderate severity",
            plan: "Prescribed Medication A 500mg BID with food x14 days, Medication B 250mg QD AM x7 days. Rest, hydration, temperature monitoring. Follow-up in 2 weeks.",
            date: new Date().toISOString()
        };
    }

    /**
     * Extract diagnosis from transcript
     */
    extractDiagnosis(transcript) {
        return {
            patientId: "P" + Math.floor(Math.random() * 100000),
            appointmentDate: new Date().toISOString(),
            diagnosis: {
                condition: "Ligma",
                icd10Code: "A00.0",
                severity: "moderate",
                notes: "Patient presents with typical symptoms. Treatment plan initiated with medication and follow-up scheduled."
            },
            medications: [
                {
                    name: "Medication A",
                    dosage: "500mg",
                    frequency: "twice daily",
                    duration: "14 days",
                    instructions: "Take with food"
                },
                {
                    name: "Medication B",
                    dosage: "250mg",
                    frequency: "once daily",
                    duration: "7 days",
                    instructions: "Take in the morning"
                }
            ],
            followUp: {
                date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
                reason: "Check progress",
                type: "in-person"
            },
            tasks: [
                {
                    task: "Rest and hydration",
                    frequency: "daily",
                    duration: "1 week"
                },
                {
                    task: "Monitor temperature",
                    frequency: "twice daily",
                    duration: "1 week"
                }
            ]
        };
    }

    /**
     * Check if the service is properly configured
     */
    isConfigured() {
        return true; // Always available for POC
    }

    /**
     * Get service status
     */
    getStatus() {
        return {
            configured: true,
            service: 'Clinical AI (POC)',
            features: {
                stt: 'GraniteSpeech (simulated)',
                imageAnalysis: 'IBM Watson (simulated)',
                chat: 'Context-aware responses'
            }
        };
    }
}

export default new ClinicalAIService();

// Made with Bob