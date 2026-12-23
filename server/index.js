import express from 'express';
import cors from 'cors';
import { leetCodeStats, personalInfo, projects } from '../src/data/resumeData.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', server: 'Bhanu Agrawal Portfolio Express Backend', timestamp: new Date() });
});

// LeetCode Stats endpoint
app.get('/api/leetcode', (req, res) => {
  res.json({
    success: true,
    data: leetCodeStats
  });
});

// Resume Metadata endpoint
app.get('/api/resume', (req, res) => {
  res.json({
    success: true,
    personalInfo,
    downloadUrl: '#resume-download'
  });
});

// Interactive StudySync AI Study Plan Generator Simulator
app.post('/api/ai-demo/studysync', (req, res) => {
  const { subject, days, hoursPerDay } = req.body;
  const targetSubject = subject || 'Data Structures & Full Stack Web Dev';
  const targetDays = days || 7;
  const targetHours = hoursPerDay || 3;

  // Generate realistic LLaMA-style response tailored to user input
  const responsePlan = {
    title: `AI-Generated Study Roadmap: ${targetSubject}`,
    metadata: {
      generatedBy: "Groq LLaMA-3-8B-Instruct (StudySync Engine)",
      totalDays: targetDays,
      dailyCommitment: `${targetHours} Hours/Day`,
      status: "Optimized for High Retention"
    },
    modules: [
      {
        day: "Day 1-2: Fundamentals & Architecture",
        focus: `Deep dive into ${targetSubject} foundational concepts and state management.`,
        tasks: [
          `Review core syntax, memory layout, and API structures.`,
          `Solve 3 targeted LeetCode problem patterns related to array/string manipulation.`,
          `Set up modular project structure using React & Node.js.`
        ]
      },
      {
        day: `Day 3-${Math.min(targetDays, 5)}: Core Implementation & Backend APIs`,
        focus: `Building REST endpoints, database schema optimization, and middleware.`,
        tasks: [
          `Implement MongoDB schema & Express routes with error handling.`,
          `Integrate asynchronous service handlers and AI API bindings.`,
          `Write unit tests using Mocha/unittest to ensure 100% test coverage.`
        ]
      },
      {
        day: `Day ${targetDays}: Deployment & Optimization`,
        focus: `GCP deployment, response latency reduction, and final review.`,
        tasks: [
          `Deploy application build onto Google Cloud Platform.`,
          `Verify load times and optimize API payload size under 300ms.`,
          `Conduct end-to-end user workflow verification.`
        ]
      }
    ]
  };

  setTimeout(() => {
    res.json({
      success: true,
      plan: responsePlan
    });
  }, 400); // realistic AI response delay simulation
});

// Contact Form submission endpoint
const messagesDatabase = [];

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message fields are required.'
    });
  }

  const newMessage = {
    id: `msg_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    subject: subject ? subject.trim() : 'Portfolio Inquiry',
    message: message.trim(),
    createdAt: new Date()
  };

  messagesDatabase.push(newMessage);
  console.log(`[CONTACT FORM SUBMISSION] From: ${newMessage.name} <${newMessage.email}>`);

  return res.json({
    success: true,
    message: `Thank you, ${newMessage.name}! Your message has been transmitted successfully to Bhanu Agrawal.`,
    submissionId: newMessage.id
  });
});

app.listen(PORT, () => {
  console.log(`⚡ Bhanu Agrawal Portfolio API running on http://localhost:${PORT}`);
});
