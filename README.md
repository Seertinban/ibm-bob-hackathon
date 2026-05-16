# Clinical AI - Post-Appointment Care Assistant

An AI-powered healthcare application that transforms post-doctor appointments into actionable treatment plans and provides ongoing patient support through intelligent chat interactions.

## 🎯 Overview

**Clinical AI** helps bridge the gap between doctor appointments and patient care by:
- Converting voice recordings of appointments into structured treatment plans
- Providing AI-powered chat support for post-appointment questions
- Analyzing symptoms through image recognition
- Escalating complex cases to human clinicians
- Scheduling medications, tasks, and follow-up appointments

## ✨ Key Features

### 1. 🎙️ Post-Appointment Processing
- **Speech-to-Text Conversion**: Transform voice recordings of doctor appointments into text using GraniteSpeech
- **Clinical Note Generation**: Automatically create structured clinical notes from appointment transcripts
- **Treatment Plan Extraction**: Identify and organize diagnoses, medications, and care instructions

### 2. 💬 AI Chatbot Assistant
- **Context-Aware Conversations**: Chat with AI that understands your specific diagnosis and treatment plan
- **Appointment Summarization**: Get clear summaries of what was discussed during your appointment
- **Question Answering**: Ask follow-up questions about your diagnosis, medications, or care instructions

### 3. 📅 Smart Scheduling
- **Medication Reminders**: Automatic scheduling of medication doses
- **Task Management**: Track treatment-related tasks and activities
- **Follow-up Appointments**: Schedule and manage future doctor visits

### 4. 📸 Symptom Analysis
- **Image-Based Assessment**: Upload photos of symptoms for AI analysis
- **Visual Tracking**: Monitor symptom progression over time
- **Documentation**: Keep visual records for healthcare providers

### 5. 🚨 Human Escalation
- **Complexity Detection**: Automatically identify when issues require human intervention
- **Seamless Handoff**: Transfer conversations to clinicians with full context
- **Priority Routing**: Urgent cases get immediate attention

## 🔄 Conceptual Flow

```
1. Doctor diagnoses patient (e.g., with Ligma)
   ↓
2. Patient records or uploads appointment audio
   ↓
3. System converts speech to text (GraniteSpeech STT)
   ↓
4. AI generates clinical note and treatment plan
   ↓
5. Diagnosis stored as structured JSON
   ↓
6. Patient can now:
   - Chat with AI about their diagnosis
   - Ask questions about treatment
   - Schedule medications/appointments
   - Upload symptom images
   - Get escalated to clinician if needed
```

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, or Edge)
- No installation required for POC!

### Running the Application

1. **Navigate to the frontend directory**:
   ```bash
   cd clinician-copilot-poc/frontend
   ```

2. **Open the homepage**:
   - Simply double-click `index.html`, or
   - Right-click `index.html` → Open with → Your preferred browser

3. **Start using the app**:
   - Upload an appointment recording (simulated)
   - Chat with the AI about your diagnosis
   - Schedule medications and appointments
   - Upload symptom images for analysis

## 📖 How to Use

### Step 1: Upload Appointment Recording
1. Click "Upload Appointment Recording" button
2. Select an audio file (MP3, WAV, M4A)
3. Wait for speech-to-text processing
4. Review the generated clinical note

### Step 2: Review Your Diagnosis
1. View the structured diagnosis information
2. See medications, dosages, and instructions
3. Check scheduled follow-up appointments

### Step 3: Chat with AI Assistant
1. Ask questions about your diagnosis
2. Get clarification on treatment instructions
3. Request medication information
4. Schedule reminders and tasks

### Step 4: Track Symptoms
1. Upload symptom photos
2. Get AI-powered analysis
3. Track changes over time
4. Share with your doctor

### Step 5: Get Help When Needed
1. Complex questions trigger escalation
2. Human clinician reviews your case
3. Receive expert guidance
4. Continue care seamlessly

## 🧪 Demo Scenarios

### Scenario 1: Post-Appointment Upload
**Steps**:
1. Click "Upload Appointment Recording"
2. Select demo audio file
3. Watch as the system processes the recording
4. Review the generated clinical note

**Expected Result**: 
- Transcript displayed
- Clinical note generated
- Diagnosis stored as JSON
- Chat interface activated

### Scenario 2: Medication Questions
**Steps**:
1. After uploading appointment, ask: "When should I take my medication?"
2. AI responds based on your specific treatment plan
3. Ask follow-up: "What if I miss a dose?"

**Expected Result**: Personalized responses based on your diagnosis

### Scenario 3: Symptom Image Upload
**Steps**:
1. Click "Upload Symptom Image"
2. Select a photo
3. Receive AI analysis
4. Get recommendations

**Expected Result**: Image analysis with actionable insights

### Scenario 4: Escalation to Clinician
**Steps**:
1. Ask a complex medical question
2. System detects complexity
3. Escalation prompt appears
4. Clinician receives full context

**Expected Result**: Seamless handoff with conversation history

## 📊 Data Structure

### Diagnosis JSON Format
```json
{
  "patientId": "P12345",
  "appointmentDate": "2026-05-16T10:30:00Z",
  "diagnosis": {
    "condition": "Ligma",
    "icd10Code": "A00.0",
    "severity": "moderate",
    "notes": "Patient presents with typical symptoms..."
  },
  "medications": [
    {
      "name": "Medication A",
      "dosage": "500mg",
      "frequency": "twice daily",
      "duration": "14 days",
      "instructions": "Take with food"
    }
  ],
  "followUp": {
    "date": "2026-05-30T10:30:00Z",
    "reason": "Check progress",
    "type": "in-person"
  },
  "tasks": [
    {
      "task": "Rest and hydration",
      "frequency": "daily",
      "duration": "1 week"
    }
  ]
}
```

## 🏗️ Technical Architecture

### Current POC Stack
- **Frontend**: Pure HTML5, CSS3, JavaScript (Vanilla JS)
- **Speech-to-Text**: GraniteSpeech (simulated in POC)
- **Image Analysis**: Placeholder for future ML integration
- **Data Storage**: LocalStorage (JSON format)
- **State Management**: JavaScript objects

### Planned Production Stack
- **Frontend**: React 18 with Vite
- **Backend**: Node.js with Express.js
- **STT Service**: IBM GraniteSpeech
- **AI Model**: IBM watsonx.ai
- **Image Analysis**: IBM Watson Visual Recognition
- **Database**: PostgreSQL with encryption
- **Authentication**: OAuth 2.0 / SAML

## 📁 Project Structure

```
clinician-copilot-poc/
├── frontend/
│   ├── index.html          # Main application (standalone POC)
│   ├── src/
│   │   ├── components/     # Future React components
│   │   ├── assets/         # Images, icons
│   │   └── styles/         # Additional stylesheets
│   └── public/             # Static assets
├── backend/                # Future backend API
│   ├── src/
│   │   ├── server.js      # Express server
│   │   ├── routes/        # API routes
│   │   └── services/      # Business logic
│   └── package.json
└── README.md              # This file
```

## 🎨 Features Demonstrated

### ✅ Implemented in POC
- [x] Clean, modern UI with gradient design
- [x] Appointment recording upload interface
- [x] Speech-to-text simulation
- [x] Clinical note generation
- [x] Diagnosis JSON structure
- [x] AI chatbot with context awareness
- [x] Medication scheduling interface
- [x] Symptom image upload
- [x] Escalation detection and routing
- [x] Responsive design (mobile-friendly)

### 🔮 Future Enhancements
- [ ] Real GraniteSpeech STT integration
- [ ] IBM watsonx.ai model integration
- [ ] Real-time image analysis
- [ ] Clinician dashboard
- [ ] User authentication
- [ ] Secure data storage (HIPAA compliant)
- [ ] Multi-language support
- [ ] Push notifications for reminders
- [ ] Integration with EHR systems
- [ ] Analytics and insights

## 🛡️ Safety Features

### Escalation Triggers
The system monitors for situations requiring human intervention:
- Complex medical questions beyond AI scope
- Contradictory information
- Severe symptom reports
- Medication interaction concerns
- Patient confusion or distress
- Emergency situations

**When detected**: Immediate escalation with full conversation context

## 🔒 Security & Compliance Notes

### Current POC
- No data persistence (localStorage only)
- No user authentication
- No PHI/PII transmission
- Educational purposes only

### Production Requirements
- HIPAA compliance mandatory
- End-to-end encryption
- Audit logging
- Role-based access control
- Data retention policies
- Regular security audits

## 📝 Medical Disclaimer

**IMPORTANT**: This is a proof of concept for demonstration purposes only. The information provided by this system is for educational purposes and does not constitute medical advice, diagnosis, or treatment.

**For medical emergencies**:
- Call 911 (US) or your local emergency number
- Go to the nearest emergency department
- Contact your healthcare provider immediately

## 🤝 Contributing

This is a proof of concept. For production development:
1. Review the architecture plan
2. Follow implementation phases
3. Ensure all safety features are tested
4. Maintain medical disclaimer compliance
5. Document all changes

## 📄 License

Proof of Concept - Internal Use Only

---

**Built with ❤️ for better post-appointment care**

*Empowering patients with AI-powered healthcare support.*