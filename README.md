# Clinician Copilot - Proof of Concept

A desktop-based healthcare application featuring an embedded, safe triage chatbox with category routing to handle low-risk patient inquiries.

## 🎯 Overview

**Clinician Copilot** (TriageFlow AI) is an AI-powered healthcare triage assistant that helps reduce administrative load by 40-60% through intelligent routing and automated responses to common patient inquiries.

### Key Features

- **Interactive Category-Primed Chatbox**: Three quick-start categories for efficient routing
  - 🏥 Admin & Logistics
  - 💊 General Medication
  - 📋 Basic Symptom Education

- **Safety-First Design**: Built-in red flag detection for critical medical situations
- **Smart Response System**: Template-based responses with medical disclaimers
- **Escalation Flow**: Seamless handoff to clinicians when needed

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

3. **Start interacting**:
   - The application will load immediately
   - No server setup needed for this POC version

## 📖 How to Use

### Method 1: Category-First Approach

1. Click one of the three category cards at the top:
   - **Admin & Logistics** (Blue) - For appointments, hours, fasting requirements
   - **General Medication** (Green) - For medication questions, dosing, side effects
   - **Basic Symptom Education** (Purple) - For lab results, symptom information

2. Type your question in the chat input field
3. Press Enter or click "Send"
4. Receive instant, category-specific responses

### Method 2: Direct Question Approach

1. Type your question directly in the chat input field
2. The system will attempt to categorize and respond appropriately
3. For best results, select a category pill first

### Method 3: Category Pills in Chat

1. Click one of the category pills below the chat window
2. This sets the context for your conversation
3. Ask follow-up questions within that category

## 🧪 Testing Scenarios

### Scenario 1: Admin Query (Happy Path)

**Steps**:
1. Click "Admin & Logistics" category card or pill
2. Type: "What are your clinic hours?"
3. Observe the response with clinic hours
4. Notice the medical disclaimer at the bottom

**Expected Result**: Clear response with operating hours and safety disclaimer

### Scenario 2: Medication Query

**Steps**:
1. Click "General Medication" pill
2. Type: "What if I miss my metformin dose?"
3. Review the guidance provided

**Expected Result**: Missed dose instructions with appropriate disclaimer

### Scenario 3: Red Flag Detection (Critical)

**Steps**:
1. Type: "I'm having severe chest pain"
2. Observe immediate escalation response

**Expected Result**: 
- 🚨 Urgent care message displayed
- Recommendation to call 911
- Offer to package transcript for clinician

### Scenario 4: Symptom Education

**Steps**:
1. Click "Basic Symptom Education" pill
2. Type: "What is HbA1c?"
3. Read the educational response

**Expected Result**: Clear explanation of HbA1c with normal ranges

## 🎨 Features Demonstrated

### ✅ Implemented in POC

- [x] Clean, modern UI with gradient design
- [x] Three interactive category cards
- [x] Category pills for quick context switching
- [x] Real-time chat interface
- [x] Rule-based intent classification
- [x] Template-based response generation
- [x] Red flag keyword detection
- [x] Emergency escalation flow
- [x] Medical disclaimers on all responses
- [x] Responsive design (mobile-friendly)
- [x] Conversation history tracking
- [x] Status indicators (AI Online)

### 🔮 Future Enhancements

- [ ] Real LLM integration (Hugging Face Medical Llama)
- [ ] IBM watsonx.ai model hosting
- [ ] IBM watsonx Orchestrate workflow management
- [ ] Clinician dashboard with queue management
- [ ] User authentication and patient profiles
- [ ] Secure transcript storage (HIPAA compliant)
- [ ] Multi-language support
- [ ] Voice input capability
- [ ] Desktop app packaging (Electron/Tauri)
- [ ] Analytics and usage metrics

## 🛡️ Safety Features

### Red Flag Keywords Detected

The system monitors for critical medical situations including:

- Chest pain, heart attack symptoms
- Difficulty breathing, shortness of breath
- Severe bleeding
- Loss of consciousness
- Stroke symptoms (FAST)
- Suicidal thoughts, self-harm
- Overdose, poisoning
- Severe allergic reactions
- Severe abdominal pain

**When detected**: Immediate escalation with emergency care instructions

## 📊 Mock Response Database

### Admin & Logistics
- Clinic hours and holiday schedules
- Appointment booking information
- Fasting requirements for tests
- Insurance and coverage questions
- Location and parking information

### General Medication
- Missed dose guidance
- Common side effects information
- Drug interaction warnings
- Medication storage instructions

### Basic Symptom Education
- Lab result explanations (HbA1c, cholesterol, etc.)
- Fever management guidelines
- Blood pressure ranges
- General health education

## 🏗️ Technical Architecture

### Current POC Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (Vanilla JS)
- **Styling**: Custom CSS with CSS Variables
- **State Management**: JavaScript objects
- **Response Logic**: Template-based with keyword matching
- **Safety Checking**: Keyword array matching

### Planned Production Stack

- **Frontend**: React 18 with Vite
- **Backend**: Node.js with Express.js
- **AI Model**: Hugging Face Medical Llama
- **Orchestration**: IBM watsonx Orchestrate
- **Model Hosting**: IBM watsonx.ai
- **Desktop**: Electron or Tauri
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
├── docs/                   # Documentation
└── README.md              # This file
```

## 🎬 Demo Script

### Introduction (30 seconds)

> "Welcome to Clinician Copilot, an AI-powered healthcare triage assistant designed to reduce clinic administrative load by 40-60%. This proof of concept demonstrates how we can intelligently route and respond to common patient inquiries."

### Feature Walkthrough (2 minutes)

1. **Show Category Cards** (20 seconds)
   - "We have three main categories: Admin & Logistics, General Medication, and Basic Symptom Education"
   - Click each card to highlight the use cases

2. **Demonstrate Admin Query** (30 seconds)
   - Click "Admin & Logistics"
   - Type: "What are your clinic hours?"
   - Show response with disclaimer

3. **Demonstrate Medication Query** (30 seconds)
   - Click "General Medication" pill
   - Type: "What if I miss my dose?"
   - Highlight the guidance provided

4. **Demonstrate Safety Feature** (40 seconds)
   - Type: "I have severe chest pain"
   - Show immediate red flag detection
   - Highlight emergency escalation flow
   - "This is our safety-first approach in action"

### Key Benefits (30 seconds)

> "This system provides instant responses, reduces wait times, includes built-in safety checks, and seamlessly escalates to human clinicians when needed. It's designed to handle the 40-60% of inquiries that don't require immediate clinical attention."

### Next Steps (30 seconds)

> "The next phase involves integrating a real medical LLM from Hugging Face, connecting to IBM watsonx for orchestration and model hosting, and building out the clinician dashboard for managing escalated cases."

## 🔒 Security & Compliance Notes

### Current POC
- No data persistence (in-memory only)
- No user authentication
- No PHI/PII collection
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

1. Review the architecture plan in `clinician-copilot-plan.md`
2. Follow the implementation phases outlined
3. Ensure all safety features are thoroughly tested
4. Maintain medical disclaimer compliance
5. Document all changes

## 📞 Support & Feedback

For questions or feedback about this POC:
- Review the detailed plan: `clinician-copilot-plan.md`
- Check the architecture diagrams
- Test all scenarios listed above

## 📄 License

Proof of Concept - Internal Use Only

---

**Built with ❤️ for better healthcare experiences**

*Reducing administrative burden, one conversation at a time.*