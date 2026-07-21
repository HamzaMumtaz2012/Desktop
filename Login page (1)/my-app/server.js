import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'; // Install using: npm install cors

const app = express();
const port = 3001; // Changed to 3001 so it doesn't conflict with Next.js (3000)

// Middlewares
app.use(cors()); // Allows your Next.js app to talk to this server
app.use(express.json()); // Allows Express to read JSON body data sent from frontend

// MongoDB Schema & Model
const systemSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
});
const System = mongoose.model('System', systemSchema);

// Safe Database Connection inside an async block or promise chain
mongoose.connect('mongodb://127.0.0.1:27017/loginapp')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Changed route to POST because login sends data
app.post('/api/login', async (req, res) => {
  try {
    // Read values directly from the frontend's network request body
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const system = new System({ email, password });
    await system.save();
    
    console.log('Credentials saved successfully');
    return res.status(200).json({ message: 'Data saved successfully' });
    
  } catch (error) {
    console.error('Failed to save system:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
  // REMOVED mongoose.disconnect() from here. 
  // If you disconnect here, the server can only handle exactly ONE user request before crashing.
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
