import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import chatRoutes from './routes/chat.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// CORS configuration
const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// API routes
app.use('/api/chat', chatRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'Clinician Copilot API',
        version: '1.0.0',
        description: 'Backend API for AI-Powered Healthcare Triage',
        endpoints: {
            health: '/health',
            chat: '/api/chat',
            createSession: '/api/chat/session',
            getSession: '/api/chat/session/:sessionId',
            escalate: '/api/chat/escalate',
            escalatedSessions: '/api/chat/escalated',
            stats: '/api/chat/stats'
        },
        documentation: 'See README.md for full API documentation'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: req.path,
        method: req.method
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    
    res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🏥 Clinician Copilot Backend Server');
    console.log('='.repeat(50));
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Server running on: http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`API endpoint: http://localhost:${PORT}/api/chat`);
    console.log('='.repeat(50));
    
    // Check Hugging Face configuration
    if (!process.env.HUGGINGFACE_API_KEY) {
        console.warn('⚠️  WARNING: HUGGINGFACE_API_KEY not set!');
        console.warn('   The AI service will not work without an API key.');
        console.warn('   Please set it in your .env file.');
        console.log('='.repeat(50));
    } else {
        console.log('✅ Hugging Face API key configured');
        console.log(`   Model: ${process.env.HUGGINGFACE_MODEL || 'epfl-llm/meditron-7b'}`);
        console.log('='.repeat(50));
    }
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    process.exit(0);
});

export default app;

// Made with Bob
