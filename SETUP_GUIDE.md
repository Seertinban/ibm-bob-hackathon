# 🚀 Complete Setup Guide - Clinician Copilot with Hugging Face AI

This guide will walk you through setting up the complete Clinician Copilot system with real AI integration using Hugging Face.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Getting Hugging Face API Key](#getting-hugging-face-api-key)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Testing the System](#testing-the-system)
6. [Troubleshooting](#troubleshooting)
7. [Next Steps](#next-steps)

---

## Prerequisites

### Required Software

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Modern web browser** (Chrome, Firefox, Safari, or Edge)
- **Text editor** (VS Code recommended)

### Check Your Installation

```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 8.0.0 or higher
```

---

## Getting Hugging Face API Key

### Step 1: Create Account

1. Go to [https://huggingface.co/](https://huggingface.co/)
2. Click "Sign Up" in the top right
3. Complete registration with email or GitHub

### Step 2: Generate API Token

1. Log in to Hugging Face
2. Click your profile picture → **Settings**
3. Navigate to **Access Tokens** in the left sidebar
4. Click **New token**
5. Configure token:
   - **Name**: `Clinician Copilot`
   - **Role**: Select **Read**
   - Click **Generate a token**
6. **Copy the token immediately** (you won't see it again!)

### Step 3: Save Your Token

Keep your token safe - you'll need it in the next step!

---

## Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd clinician-copilot-poc/backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Express.js (web server)
- Hugging Face Inference SDK
- CORS, Helmet (security)
- dotenv (environment variables)
- And other dependencies

**Expected output:**
```
added 150 packages in 30s
```

### Step 3: Configure Environment Variables

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit the `.env` file:**
   
   **Windows:**
   ```bash
   notepad .env
   ```
   
   **Mac/Linux:**
   ```bash
   nano .env
   ```

3. **Add your Hugging Face API key:**
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # Hugging Face Configuration
   HUGGINGFACE_API_KEY=hf_your_actual_token_here_replace_this

   # Medical LLM Model (choose one)
   HUGGINGFACE_MODEL=epfl-llm/meditron-7b

   # CORS Configuration
   CORS_ORIGIN=http://localhost:5173

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100

   # Session Configuration
   SESSION_TIMEOUT_MS=1800000
   ```

4. **Save and close** the file

### Step 4: Start the Backend Server

```bash
npm run dev
```

**Expected output:**
```
==================================================
🏥 Clinician Copilot Backend Server
==================================================
Environment: development
Server running on: http://localhost:3000
Health check: http://localhost:3000/health
API endpoint: http://localhost:3000/api/chat
==================================================
✅ Hugging Face API key configured
   Model: epfl-llm/meditron-7b
==================================================
```

### Step 5: Test the Backend

Open a new terminal and run:

```bash
curl http://localhost:3000/health
```

**Expected response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-05-16T06:00:00.000Z",
  "uptime": 5.123,
  "environment": "development"
}
```

✅ **Backend is ready!** Keep this terminal open.

---

## Frontend Setup

### Option A: Simple HTML (Current Setup)

The frontend is already set up! Just open the HTML files in your browser.

#### Step 1: Open Patient Interface

1. Navigate to `clinician-copilot-poc/frontend/`
2. Double-click `index.html`
3. Your browser will open the application

#### Step 2: Open Clinician Dashboard

1. In the same folder, double-click `dashboard.html`
2. This opens the clinician dashboard in a new tab

### Option B: Using a Local Server (Recommended for Development)

If you want to use a local development server:

```bash
# Install a simple HTTP server globally
npm install -g http-server

# Navigate to frontend directory
cd clinician-copilot-poc/frontend

# Start the server
http-server -p 5173

# Open in browser
# http://localhost:5173/index.html
# http://localhost:5173/dashboard.html
```

---

## Testing the System

### Test 1: Basic Chat Functionality

1. **Open** `index.html` in your browser
2. **Click** the "Admin & Logistics" pill
3. **Type**: `What are your clinic hours?`
4. **Press** Enter or click Send
5. **Wait** 2-5 seconds for AI response
6. **Verify** you get a response with a medical disclaimer

✅ **Success**: You should see an AI-generated response!

### Test 2: Safety Detection

1. **Type**: `I'm having severe chest pain`
2. **Press** Enter
3. **Verify** you see an emergency escalation message
4. **Check** the message directs you to call 911

✅ **Success**: Safety system is working!

### Test 3: Category Switching

1. **Click** "General Medication" pill
2. **Type**: `What if I miss my dose?`
3. **Verify** you get medication-specific guidance

✅ **Success**: Category routing works!

### Test 4: Clinician Dashboard

1. **Open** `dashboard.html` in a new tab
2. **Verify** you see session statistics
3. **Trigger** an escalation in the patient interface (use chest pain message)
4. **Refresh** the dashboard
5. **Verify** the escalated session appears

✅ **Success**: Dashboard integration works!

### Test 5: API Direct Test

Test the API directly with curl:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What are your clinic hours?",
    "category": "admin"
  }'
```

✅ **Success**: You should get a JSON response with AI-generated text!

---

## Troubleshooting

### Problem: "HUGGINGFACE_API_KEY not set" Warning

**Cause**: API key not configured in `.env` file

**Solution**:
1. Check that `.env` file exists in `backend/` directory
2. Verify the API key is correctly pasted (no extra spaces)
3. Restart the backend server
4. Check the key is valid on Hugging Face website

### Problem: "Failed to connect to Hugging Face"

**Cause**: Network issues or invalid API key

**Solution**:
1. Check your internet connection
2. Verify API key is valid (try generating a new one)
3. Check Hugging Face service status: https://status.huggingface.co/
4. Try a different model in `.env`:
   ```env
   HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf
   ```

### Problem: "CORS Error" in Browser Console

**Cause**: Frontend and backend on different origins

**Solution**:
1. Make sure backend is running on `http://localhost:3000`
2. If using http-server, run it on port 5173
3. Update `CORS_ORIGIN` in `.env` if needed

### Problem: Slow AI Responses

**Cause**: Model loading or high API usage

**Solution**:
1. First request is always slower (model loading)
2. Subsequent requests should be faster
3. Try a smaller/faster model:
   ```env
   HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf
   ```
4. Check your Hugging Face account limits

### Problem: "Session not found"

**Cause**: Session expired (30 min timeout)

**Solution**:
1. Refresh the page to create a new session
2. Sessions are stored in memory (lost on server restart)
3. For production, implement database storage

### Problem: Backend Won't Start

**Cause**: Port 3000 already in use

**Solution**:
1. Check what's using port 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   
   # Mac/Linux
   lsof -i :3000
   ```
2. Kill the process or change port in `.env`:
   ```env
   PORT=3001
   ```
3. Update frontend API_URL if you change the port

---

## Next Steps

### 1. Customize Responses

Edit the system prompts in `backend/src/services/huggingfaceService.js`:

```javascript
buildSystemPrompt(category) {
    const prompts = {
        admin: `Your custom admin prompt here...`,
        medication: `Your custom medication prompt here...`,
        symptom: `Your custom symptom prompt here...`
    };
    return prompts[category];
}
```

### 2. Try Different Models

Experiment with different medical LLMs:

```env
# Medical specialist
HUGGINGFACE_MODEL=epfl-llm/meditron-7b

# Biomedical focus
HUGGINGFACE_MODEL=microsoft/BioGPT-Large

# General purpose (faster)
HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf
```

### 3. Add More Categories

1. Update category pills in `index.html`
2. Add new category logic in `backend/src/services/huggingfaceService.js`
3. Update safety checker if needed

### 4. Implement Database

For production, replace in-memory sessions with a database:

```bash
npm install pg  # PostgreSQL
# or
npm install mongodb  # MongoDB
```

### 5. Deploy to Production

See deployment guides:
- [Deploy to Render](https://render.com/docs)
- [Deploy to Railway](https://railway.app/docs)
- [Deploy to Heroku](https://devcenter.heroku.com/)

### 6. Add Authentication

Implement user authentication:
- OAuth 2.0 for patients
- SAML for healthcare providers
- Role-based access control

### 7. HIPAA Compliance

For production healthcare use:
- Implement end-to-end encryption
- Add audit logging
- Secure data storage
- Regular security audits
- Business Associate Agreement (BAA)

---

## 📊 System Architecture

```
┌─────────────────┐
│  Patient UI     │
│  (index.html)   │
└────────┬────────┘
         │
         │ HTTP/REST
         │
┌────────▼────────┐
│  Express API    │
│  (port 3000)    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼──┐  ┌──▼────┐
│Safety│  │Session│
│Check │  │Manager│
└───┬──┘  └───────┘
    │
┌───▼──────────┐
│ Hugging Face │
│   API        │
└──────────────┘
```

---

## 🎯 Success Checklist

After completing this guide, you should have:

- [x] Node.js and npm installed
- [x] Hugging Face account created
- [x] API key generated and configured
- [x] Backend server running on port 3000
- [x] Frontend accessible in browser
- [x] AI responses working
- [x] Safety detection functioning
- [x] Dashboard displaying sessions
- [x] All tests passing

---

## 📚 Additional Resources

- **Hugging Face Docs**: https://huggingface.co/docs
- **Express.js Guide**: https://expressjs.com/
- **Medical LLM Models**: https://huggingface.co/models?pipeline_tag=text-generation&search=medical
- **Project README**: See `README.md` for full documentation
- **Backend README**: See `backend/README.md` for API details

---

## 🆘 Getting Help

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review backend logs in the terminal
3. Check browser console for errors (F12)
4. Verify all prerequisites are installed
5. Ensure API key is valid and has correct permissions

---

## 🎉 Congratulations!

You now have a fully functional AI-powered healthcare triage system with:

✅ Real medical LLM integration via Hugging Face  
✅ Safety-first red flag detection  
✅ Category-based intelligent routing  
✅ Session management and persistence  
✅ Clinician dashboard for escalations  
✅ Professional UI/UX design  

**Ready to demo!** 🚀