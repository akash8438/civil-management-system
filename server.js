const dotenv = require('dotenv');
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const { createServer } = require('http');
const { Server } = require('socket.io');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow all origins (mobile, etc.)
        methods: ["GET", "POST"]
    }
});

// Handle HTTP server client errors to prevent crashes/warnings
httpServer.on('clientError', (err, socket) => {
    if (err.code === 'ERR_HTTP_REQUEST_TIMEOUT' || err.code === 'ECONNRESET') {
        // Silently destroy the socket for common timeout/reset errors
        socket.destroy();
        return;
    }
    console.error('HTTP Client Error:', err);
    socket.destroy(err);
});

app.set('socketio', io);

// Socket.IO Connection Handler
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);
    const userId = socket.handshake.query.userId;
    if (userId) {
        socket.join(userId);
        console.log(`User ${userId} joined their private room.`);
    }
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/materials', require('./routes/materialRoutes'));
app.use('/api/expenses', require('./routes/expenseRoutes'));
app.use('/api/workers', require('./routes/workerRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));

app.get('/', (req, res) => {
    res.send('Civil Management System API is running...');
});

// Error handling
app.use(notFound);
app.use(errorHandler);

// Connect to database and Start Server
const startServer = async () => {
    const MAX_RETRIES = 5;
    let retries = 0;

    while (retries < MAX_RETRIES) {
        try {
            await connectDB();

            const PORT = process.env.PORT || 5000;
            httpServer.listen(PORT, () => {
                console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
            });
            break; // Exit loop on success
        } catch (err) {
            retries++;
            console.error(`⚠️ Connection attempt ${retries} failed. Retrying in 5 seconds...`);
            if (retries === MAX_RETRIES) {
                console.error('💥 Critical: Could not connect to MongoDB. Exiting...');
                process.exit(1);
            }
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }
};

startServer();
