# Clinician Copilot Backend

Backend API server for the Clinician Copilot healthcare triage system with Hugging Face AI integration.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Hugging Face account and API key
- npm or yarn package manager

### Installation

1. **Navigate to backend directory**:
   ```bash
   cd clinician-copilot-poc/backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file** and add your Hugging Face API key:
   ```env
   HUGGINGFACE_API_KEY=your_actual_api_key_here
   ```

5. **Start the server**:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000`

## 🔑 Getting a Hugging Face API Key

1. Go to [Hugging Face](https://huggingface.co/)
2. Sign up or log in
3. Go to Settings → Access Tokens
4. Click "New token"
5. Give it a name (e.g., "Clinician Copilot")
6. Select "Read" permissions
7. Copy the token and paste it in your `.env` file

## 📋 Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | 3000 | No |
| `NODE_ENV` | Environment | development | No |
| `HUGGINGFACE_API_KEY` | Your HF API key | - | **Yes** |
| `HUGGINGFACE_MODEL` | Model to use | epfl-llm/meditron-7b | No |
| `CORS_ORIGIN` | Allowed origin | http://localhost:5173 | No |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 (15 min) | No |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 | No |
| `SESSION_TIMEOUT_MS` | Session timeout | 1800000 (30 min) | No |

## 🤖 Recommended Medical LLM Models

### Option 1: Meditron (Recommended)
```env
HUGGINGFACE_MODEL=epfl-llm/meditron-7b
```
- **Best for**: Medical conversations
- **Pros**: Specialized medical training, accurate terminology
- **Cons**: Requires more compute resources

### Option 2: BioGPT
```env
HUGGINGFACE_MODEL=microsoft/BioGPT-Large
```
- **Best for**: Biomedical information
- **Pros**: Strong biomedical knowledge
- **Cons**: May be verbose

### Option 3: Llama 2 Chat (Fallback)
```env
HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf
```
- **Best for**: General conversations
- **Pros**: Fast, reliable, good general knowledge
- **Cons**: Not specialized for medical content

## 📡 API Endpoints

### Health Check
```http
GET /health
```
Returns server health status.

### Create Session
```http
POST /api/chat/session
```
Creates a new chat session.

**Response**:
```json
{
  "sessionId": "uuid-v4",
  "message": "Session created successfully"
}
```

### Send Message
```http
POST /api/chat
```

**Request Body**:
```json
{
  "message": "What are your clinic hours?",
  "category": "admin",
  "sessionId": "uuid-v4"
}
```

**Response**:
```json
{
  "sessionId": "uuid-v4",
  "response": "Our clinic is open Monday-Friday...",
  "disclaimer": "Medical disclaimer text...",
  "safetyStatus": "safe",
  "escalationRequired": false,
  "category": "admin",
  "messageCount": 2
}
```

### Get Session
```http
GET /api/chat/session/:sessionId
```
Retrieves session details and conversation history.

### Escalate Session
```http
POST /api/chat/escalate
```

**Request Body**:
```json
{
  "sessionId": "uuid-v4",
  "reason": "user_requested"
}
```

### Get Escalated Sessions
```http
GET /api/chat/escalated
```
Returns all escalated sessions (for clinician dashboard).

### Get Statistics
```http
GET /api/chat/stats
```
Returns server and session statistics.

## 🛡️ Safety Features

### Red Flag Detection

The system automatically detects critical medical situations:

- **Cardiac/Respiratory**: chest pain, difficulty breathing
- **Neurological**: stroke symptoms, unconsciousness
- **Bleeding/Trauma**: severe bleeding, major injuries
- **Mental Health**: suicidal thoughts, self-harm
- **Allergic/Toxic**: anaphylaxis, poisoning
- **Other**: severe abdominal pain, vomiting blood

### Escalation Triggers

Sessions are escalated when:
1. Red flags are detected
2. User requests human assistance
3. Conversation exceeds 5 exchanges
4. User shows frustration
5. Questions are being repeated

## 🏗️ Architecture

```
backend/
├── src/
│   ├── routes/
│   │   └── chat.js              # API route handlers
│   ├── services/
│   │   ├── huggingfaceService.js # AI integration
│   │   ├── safetyChecker.js      # Safety detection
│   │   └── sessionManager.js     # Session management
│   └── server.js                 # Express server
├── package.json
├── .env.example
└── README.md
```

## 🧪 Testing

### Test Health Endpoint
```bash
curl http://localhost:3000/health
```

### Test Chat Endpoint
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What are your clinic hours?",
    "category": "admin"
  }'
```

### Test with Postman

1. Import the API endpoints
2. Create a new session first
3. Use the returned sessionId for subsequent requests
4. Test different categories and safety scenarios

## 🔧 Development

### Run in Development Mode
```bash
npm run dev
```
Uses nodemon for auto-restart on file changes.

### Run in Production Mode
```bash
npm start
```

### Check Logs
The server logs all requests and errors to console.

## 🐛 Troubleshooting

### "HUGGINGFACE_API_KEY not set" Warning

**Problem**: API key not configured  
**Solution**: 
1. Copy `.env.example` to `.env`
2. Add your Hugging Face API key
3. Restart the server

### "Failed to connect to Hugging Face"

**Problem**: Network or API issues  
**Solution**:
1. Check your internet connection
2. Verify API key is valid
3. Check Hugging Face service status
4. Try a different model

### "Session not found"

**Problem**: Session expired or invalid  
**Solution**:
1. Sessions expire after 30 minutes of inactivity
2. Create a new session
3. Use the returned sessionId immediately

### Rate Limit Errors

**Problem**: Too many requests  
**Solution**:
1. Wait 15 minutes
2. Adjust `RATE_LIMIT_MAX_REQUESTS` in `.env`
3. Implement request queuing in frontend

## 📊 Performance

### Response Times

- **Health check**: < 10ms
- **Session creation**: < 50ms
- **Chat with AI**: 2-5 seconds (depends on model)
- **Safety check**: < 100ms

### Optimization Tips

1. **Use faster models** for development
2. **Cache common responses** (future enhancement)
3. **Implement request queuing** for high traffic
4. **Use CDN** for static assets
5. **Enable compression** middleware

## 🔐 Security

### Implemented

- ✅ Helmet.js for security headers
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Input validation
- ✅ Session timeout
- ✅ Error handling

### Recommended for Production

- [ ] HTTPS/TLS encryption
- [ ] API key authentication
- [ ] Request signing
- [ ] Database encryption
- [ ] Audit logging
- [ ] HIPAA compliance measures

## 📈 Monitoring

### Key Metrics to Track

- Active sessions
- Escalation rate
- Response times
- Error rates
- API usage
- Model performance

### Logging

All requests and errors are logged to console. For production:

1. Use a logging service (Winston, Bunyan)
2. Send logs to aggregation service (Datadog, Splunk)
3. Set up alerts for errors
4. Monitor API usage

## 🚀 Deployment

### Deploy to Render

1. Push code to GitHub
2. Connect Render to your repository
3. Set environment variables in Render dashboard
4. Deploy!

### Deploy to Railway

1. Install Railway CLI
2. Run `railway init`
3. Set environment variables
4. Run `railway up`

### Deploy to Heroku

1. Install Heroku CLI
2. Run `heroku create`
3. Set config vars: `heroku config:set HUGGINGFACE_API_KEY=your_key`
4. Push: `git push heroku main`

## 📚 Additional Resources

- [Hugging Face Inference API Docs](https://huggingface.co/docs/api-inference/index)
- [Express.js Documentation](https://expressjs.com/)
- [Medical LLM Models](https://huggingface.co/models?pipeline_tag=text-generation&sort=trending&search=medical)

## 🤝 Support

For issues or questions:
1. Check this README
2. Review the main project README
3. Check Hugging Face documentation
4. Review error logs

## 📄 License

Internal Use Only - Proof of Concept