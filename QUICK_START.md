# Clinical AI - Quick Start Guide

## 🚀 Getting Started (No Backend Required for POC)

The Clinical AI application is a **standalone frontend POC** that works directly in your browser without any backend setup!

### Option 1: Direct Browser Access (Recommended for POC)

1. **Navigate to the frontend directory**:
   ```bash
   cd clinician-copilot-poc/frontend
   ```

2. **Open the application**:
   - Double-click `index.html`, OR
   - Right-click `index.html` → Open with → Your browser

3. **Start using the app**:
   - The application loads immediately
   - All features work client-side
   - No server or API keys needed!

### Option 2: With Backend (Optional - For Future Development)

If you want to test the backend API:

1. **Install dependencies**:
   ```bash
   cd clinician-copilot-poc/backend
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Server runs on**: `http://localhost:3000`

## 📱 Using the Application

### Step 1: Upload Appointment Recording

1. Click the **"Upload Appointment"** card
2. Select any audio file (the POC simulates processing)
3. Wait for the processing animation
4. Your diagnosis will be displayed automatically

### Step 2: Review Your Diagnosis

After uploading, you'll see:
- **Condition**: Your diagnosis (e.g., Ligma)
- **Medications**: Prescribed drugs with dosages
- **Follow-up**: Next appointment details
- **Care Tasks**: Daily activities to track

### Step 3: Chat with AI

1. Scroll to the chat section
2. Ask questions like:
   - "When should I take my medication?"
   - "What if I miss a dose?"
   - "Tell me about my diagnosis"
   - "When is my follow-up appointment?"

### Step 4: Upload Symptom Images

1. Click **"Analyze Symptoms"** card
2. Upload a photo
3. Get AI-powered analysis
4. Receive recommendations

### Step 5: Get Help When Needed

- Complex questions trigger automatic escalation
- Click **"Need Help?"** for human clinician support
- Full conversation context is preserved

## 🎯 Demo Scenarios

### Scenario 1: Complete Patient Journey

1. Upload appointment recording
2. Review generated diagnosis
3. Ask: "When should I take Medication A?"
4. Ask: "What are the side effects?"
5. Upload a symptom photo
6. Ask a complex question to trigger escalation

### Scenario 2: Medication Management

1. Upload appointment
2. Ask: "What medications am I on?"
3. Ask: "What if I miss a dose?"
4. Ask: "Can I take these together?"

### Scenario 3: Follow-up Care

1. Upload appointment
2. Ask: "When is my next appointment?"
3. Ask: "What should I do daily?"
4. Ask: "How do I track my progress?"

## 🔧 Troubleshooting

### Application won't load
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Try opening in incognito/private mode
- Clear browser cache

### Upload not working
- The POC simulates file processing
- Any file type will work (it's a demo)
- Wait for the processing animation to complete

### Chat not responding
- Make sure you've uploaded an appointment first
- Check that the chat input is enabled
- Refresh the page if needed

## 📊 Data Structure

The application uses this JSON structure for diagnoses:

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

## 🎨 Features Demonstrated

✅ **Post-Appointment Processing**
- Speech-to-text simulation (GraniteSpeech placeholder)
- Clinical note generation
- Structured diagnosis extraction

✅ **AI Chatbot**
- Context-aware responses based on diagnosis
- Medication information
- Follow-up scheduling
- Care task tracking

✅ **Symptom Analysis**
- Image upload interface
- AI analysis simulation
- Recommendations

✅ **Escalation System**
- Automatic complexity detection
- Human clinician handoff
- Full conversation context

✅ **Smart Scheduling**
- Medication reminders
- Task tracking
- Appointment management

## 🔐 Privacy & Security

**Current POC**:
- All data stored in browser (localStorage)
- No server transmission
- No PHI/PII collection
- Educational purposes only

**Production Requirements**:
- HIPAA compliance
- End-to-end encryption
- Secure data storage
- Audit logging

## 📞 Support

For questions or issues:
- Review the main README.md
- Check the SETUP_GUIDE.md
- Examine the code comments

## 🎓 Learning Resources

- **Frontend**: `frontend/index.html` - Complete standalone app
- **Backend**: `backend/src/` - API structure for future
- **Services**: `backend/src/services/clinicalAIService.js` - AI logic

## 🚀 Next Steps

1. **Test all features** in the frontend
2. **Review the code** to understand the architecture
3. **Customize** the diagnosis data for your use case
4. **Integrate** real APIs (GraniteSpeech, IBM Watson, etc.)
5. **Deploy** to production with proper security

---

**Built with ❤️ for better post-appointment care**

*Ready to transform healthcare with AI!*