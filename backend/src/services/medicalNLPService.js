import dotenv from 'dotenv';

dotenv.config();

/**
 * Medical NLP Service
 * Extracts medical entities and context from appointment transcripts
 */
class MedicalNLPService {
    constructor() {
        this.icd10Map = {
            'ligma': 'A00.0',
            'diabetes': 'E11.9',
            'hypertension': 'I10',
            'asthma': 'J45.9',
            'bronchitis': 'J40',
            'pneumonia': 'J18.9',
            'flu': 'J11.1',
            'influenza': 'J11.1',
            'cold': 'J00',
            'migraine': 'G43.909',
            'arthritis': 'M19.90',
            'infection': 'A49.9',
            'fever': 'R50.9',
            'cough': 'R05'
        };
    }

    /**
     * Simulate STT processing (placeholder for GraniteSpeech)
     * In production, this would call IBM GraniteSpeech API
     */
    async simulateSTT(audioData) {
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Return mock transcript - in production, this would be real STT output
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
     * Extract medical entities from transcript using NLP patterns
     */
    extractMedicalEntities(transcript) {
        const entities = {
            conditions: [],
            medications: [],
            dosages: [],
            frequencies: [],
            durations: [],
            instructions: [],
            followUpPeriods: [],
            tasks: []
        };

        // Extract conditions (diagnosis)
        const conditionPatterns = [
            /diagnosing you with ([A-Za-z\s]+?)(?:\.|,|$)/gi,
            /diagnosed with ([A-Za-z\s]+?)(?:\.|,|$)/gi,
            /you have ([A-Za-z\s]+?)(?:\.|,|$)/gi,
            /condition is ([A-Za-z\s]+?)(?:\.|,|$)/gi,
            /suffering from ([A-Za-z\s]+?)(?:\.|,|$)/gi
        ];

        conditionPatterns.forEach(pattern => {
            const matches = transcript.matchAll(pattern);
            for (const match of matches) {
                let condition = match[1].trim();
                // Clean up the condition name
                condition = condition.replace(/\s+(and|or|with)\s+.*/i, '');
                condition = condition.replace(/\s+condition$/i, '');
                if (condition && condition.length > 2 && !entities.conditions.includes(condition)) {
                    entities.conditions.push(condition);
                }
            }
        });

        // Extract medications with dosages
        const medicationPatterns = [
            /(?:prescribing|prescribe|take)\s+([A-Za-z]+(?:\s+[A-Z])?),?\s*(\d+\s*mg)/gi,
            /medication\s+([A-Z])\s*,?\s*(\d+\s*mg)/gi,
            /([A-Za-z]+(?:\s+[A-Z])?)\s+(\d+\s*mg)/gi
        ];

        const foundMeds = new Set();
        medicationPatterns.forEach(pattern => {
            const matches = transcript.matchAll(pattern);
            for (const match of matches) {
                const medName = match[1].trim();
                const dosage = match[2] ? match[2].trim() : null;
                
                // Only add if it looks like a medication name (starts with capital, reasonable length)
                if (medName && medName.length > 1 && medName.length < 30 && !foundMeds.has(medName)) {
                    entities.medications.push(medName);
                    foundMeds.add(medName);
                    if (dosage) {
                        entities.dosages.push(dosage);
                    }
                }
            }
        });

        // Extract frequencies
        const frequencyPatterns = [
            /(once|twice|three times|four times)\s+(daily|a day|per day)/gi,
            /(every \d+ hours)/gi,
            /in the (morning|evening|night)/gi,
            /(before|after) (meals?|eating|breakfast|lunch|dinner)/gi
        ];

        frequencyPatterns.forEach(pattern => {
            const matches = transcript.matchAll(pattern);
            for (const match of matches) {
                entities.frequencies.push(match[0].trim());
            }
        });

        // Extract durations
        const durationPattern = /for (\d+\s+(?:days?|weeks?|months?))/gi;
        const durationMatches = transcript.matchAll(durationPattern);
        for (const match of durationMatches) {
            entities.durations.push(match[1].trim());
        }

        // Extract instructions
        const instructionPatterns = [
            /take with (food|water|meal)/gi,
            /take (before|after) (meals?|eating)/gi,
            /on an? (empty|full) stomach/gi,
            /with (food|meals?)/gi
        ];

        instructionPatterns.forEach(pattern => {
            const matches = transcript.matchAll(pattern);
            for (const match of matches) {
                const instruction = match[0].trim();
                if (!entities.instructions.includes(instruction)) {
                    entities.instructions.push(instruction);
                }
            }
        });

        // Extract follow-up periods
        const followUpPatterns = [
            /(?:follow[- ]?up|see you|come back|next appointment|schedule)\s+(?:in|within)\s+(\d+\s+(?:days?|weeks?|months?))/gi,
            /in\s+(\d+\s+(?:days?|weeks?|months?))\s+(?:for|to)\s+(?:check|follow|see)/gi
        ];

        followUpPatterns.forEach(pattern => {
            const matches = transcript.matchAll(pattern);
            for (const match of matches) {
                entities.followUpPeriods.push(match[1].trim());
            }
        });

        // Extract care tasks
        const taskPatterns = [
            /(rest(?:\s+and\s+(?:stay\s+)?hydrat(?:ed?|ion))?)/gi,
            /(stay hydrated|drink (?:plenty of )?(?:water|fluids))/gi,
            /(monitor|check|track)\s+(?:your\s+)?(\w+)/gi,
            /(avoid|stop|limit)\s+(\w+)/gi,
            /(get (?:plenty of )?(?:rest|sleep))/gi,
            /(exercise|walk)(?:\s+regularly)?/gi
        ];

        const foundTasks = new Set();
        taskPatterns.forEach(pattern => {
            const matches = transcript.matchAll(pattern);
            for (const match of matches) {
                let task = match[0].trim();
                // Capitalize first letter
                task = task.charAt(0).toUpperCase() + task.slice(1);
                if (task.length > 3 && !foundTasks.has(task.toLowerCase())) {
                    entities.tasks.push(task);
                    foundTasks.add(task.toLowerCase());
                }
            }
        });

        return entities;
    }

    /**
     * Determine severity from transcript context
     */
    determineSeverity(transcript) {
        const lowerTranscript = transcript.toLowerCase();
        
        if (lowerTranscript.includes('severe') || lowerTranscript.includes('serious') || 
            lowerTranscript.includes('critical') || lowerTranscript.includes('urgent') ||
            lowerTranscript.includes('emergency')) {
            return 'severe';
        } else if (lowerTranscript.includes('moderate') || lowerTranscript.includes('manageable')) {
            return 'moderate';
        } else if (lowerTranscript.includes('mild') || lowerTranscript.includes('minor') ||
                   lowerTranscript.includes('slight')) {
            return 'mild';
        }
        
        return 'moderate'; // default
    }

    /**
     * Generate clinical note from transcript and entities
     */
    generateClinicalNote(transcript, entities) {
        const chiefComplaint = entities.conditions.length > 0 
            ? `Patient presents with ${entities.conditions.join(', ')}`
            : "Patient presents with symptoms requiring evaluation";

        const severity = this.determineSeverity(transcript);
        const assessment = entities.conditions.length > 0
            ? `Diagnosed with ${entities.conditions[0]} - ${severity} severity`
            : "Assessment pending further evaluation";

        const medications = entities.medications.map((med, idx) => {
            const dosage = entities.dosages[idx] || 'as prescribed';
            const frequency = entities.frequencies[idx] || 'as directed';
            const duration = entities.durations[idx] || 'as needed';
            return `${med} ${dosage} ${frequency} x${duration}`;
        }).join(', ');

        const tasks = entities.tasks.length > 0 ? entities.tasks.join(', ') : 'Follow general care instructions';
        const followUp = entities.followUpPeriods.length > 0 
            ? `Follow-up in ${entities.followUpPeriods[0]}`
            : 'Follow-up as needed';

        const plan = medications 
            ? `${medications}. ${tasks}. ${followUp}.`
            : `${tasks}. ${followUp}.`;

        return {
            chiefComplaint,
            assessment,
            plan,
            date: new Date().toISOString()
        };
    }

    /**
     * Extract structured diagnosis from transcript
     */
    extractDiagnosis(transcript) {
        console.log('Extracting diagnosis from transcript using Medical NLP...');
        
        // Extract medical entities using NLP
        const entities = this.extractMedicalEntities(transcript);
        console.log('Extracted entities:', JSON.stringify(entities, null, 2));

        // Determine severity
        const severity = this.determineSeverity(transcript);

        // Build structured diagnosis
        const condition = entities.conditions.length > 0 
            ? entities.conditions[0] 
            : 'Condition requiring follow-up';

        // Build medications array
        const medications = entities.medications.map((med, idx) => {
            return {
                name: med,
                dosage: entities.dosages[idx] || 'as prescribed',
                frequency: entities.frequencies[idx] || 'as directed',
                duration: entities.durations[idx] || 'as needed',
                instructions: entities.instructions[idx] || 'Follow prescription label'
            };
        });

        // If no medications extracted, provide placeholder
        if (medications.length === 0) {
            medications.push({
                name: 'Prescribed medication',
                dosage: 'as prescribed',
                frequency: 'as directed',
                duration: 'as needed',
                instructions: 'Follow prescription label'
            });
        }

        // Calculate follow-up date
        let followUpDate = new Date();
        if (entities.followUpPeriods.length > 0) {
            const period = entities.followUpPeriods[0];
            const match = period.match(/(\d+)\s+(day|week|month)/i);
            if (match) {
                const amount = parseInt(match[1]);
                const unit = match[2].toLowerCase();
                
                if (unit.startsWith('day')) {
                    followUpDate.setDate(followUpDate.getDate() + amount);
                } else if (unit.startsWith('week')) {
                    followUpDate.setDate(followUpDate.getDate() + (amount * 7));
                } else if (unit.startsWith('month')) {
                    followUpDate.setMonth(followUpDate.getMonth() + amount);
                }
            }
        } else {
            // Default to 2 weeks
            followUpDate.setDate(followUpDate.getDate() + 14);
        }

        // Build tasks array
        const tasks = entities.tasks.map(task => {
            // Determine frequency from task text
            let frequency = 'daily';
            const taskLower = task.toLowerCase();
            if (taskLower.includes('twice')) {
                frequency = 'twice daily';
            } else if (taskLower.includes('three')) {
                frequency = 'three times daily';
            } else if (taskLower.includes('monitor') || taskLower.includes('check')) {
                frequency = 'as needed';
            }

            return {
                task: task,
                frequency: frequency,
                duration: '1 week'
            };
        });

        // If no tasks extracted, provide defaults
        if (tasks.length === 0) {
            tasks.push({
                task: 'Follow care instructions',
                frequency: 'as needed',
                duration: 'ongoing'
            });
        }

        const diagnosis = {
            patientId: "P" + Math.floor(Math.random() * 100000),
            appointmentDate: new Date().toISOString(),
            diagnosis: {
                condition: condition,
                icd10Code: this.getICD10Code(condition),
                severity: severity,
                notes: `Patient diagnosed with ${condition}. ${severity.charAt(0).toUpperCase() + severity.slice(1)} severity. Treatment plan initiated.`
            },
            medications: medications,
            followUp: {
                date: followUpDate.toISOString(),
                reason: "Check progress and evaluate treatment effectiveness",
                type: "in-person"
            },
            tasks: tasks
        };

        console.log('Generated diagnosis:', JSON.stringify(diagnosis, null, 2));
        return diagnosis;
    }

    /**
     * Get ICD-10 code for condition
     */
    getICD10Code(condition) {
        const lowerCondition = condition.toLowerCase();
        
        for (const [key, code] of Object.entries(this.icd10Map)) {
            if (lowerCondition.includes(key)) {
                return code;
            }
        }

        return 'R69'; // Unknown diagnosis
    }

    /**
     * Process appointment audio end-to-end
     */
    async processAppointment(audioData) {
        try {
            console.log('Processing appointment audio...');
            
            // Step 1: Convert speech to text (simulated)
            const transcript = await this.simulateSTT(audioData);
            console.log('Transcript generated');
            
            // Step 2: Extract medical entities
            const entities = this.extractMedicalEntities(transcript);
            
            // Step 3: Generate clinical note
            const clinicalNote = this.generateClinicalNote(transcript, entities);
            
            // Step 4: Extract structured diagnosis
            const diagnosis = this.extractDiagnosis(transcript);
            
            return {
                transcript,
                clinicalNote,
                diagnosis,
                entities
            };
            
        } catch (error) {
            console.error('Error processing appointment:', error);
            throw error;
        }
    }
}

export default new MedicalNLPService();

// Made with Bob