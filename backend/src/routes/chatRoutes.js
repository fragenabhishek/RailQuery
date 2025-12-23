/**
 * Chat Routes
 * API endpoint for LLM-powered chat interface
 */

import { Router } from 'express';
import { processChat } from '../llm/index.js';

const router = Router();

// Store conversation history (in-memory for demo, use Redis/DB in production)
const conversations = new Map();

/**
 * POST /api/chat
 * Process a chat message
 * Body: { message: string, sessionId?: string }
 */
router.post('/', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Message is required and must be a string'
      });
    }
    
    if (message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Message cannot be empty'
      });
    }
    
    // Generate session ID if not provided
    const session = sessionId || generateSessionId();
    
    // Process the chat message
    const result = await processChat(message.trim(), session);
    
    // Store in conversation history
    if (!conversations.has(session)) {
      conversations.set(session, []);
    }
    conversations.get(session).push({
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    });
    conversations.get(session).push({
      role: 'assistant',
      content: result,
      timestamp: new Date().toISOString()
    });
    
    // Limit conversation history
    const history = conversations.get(session);
    if (history.length > 50) {
      conversations.set(session, history.slice(-50));
    }
    
    res.json({
      success: true,
      sessionId: session,
      ...result
    });
    
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process chat message',
      error: error.message
    });
  }
});

/**
 * GET /api/chat/history/:sessionId
 * Get conversation history for a session
 */
router.get('/history/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const history = conversations.get(sessionId) || [];
    
    res.json({
      success: true,
      sessionId,
      messageCount: history.length,
      history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve history',
      error: error.message
    });
  }
});

/**
 * DELETE /api/chat/history/:sessionId
 * Clear conversation history for a session
 */
router.delete('/history/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    conversations.delete(sessionId);
    
    res.json({
      success: true,
      message: 'Conversation history cleared'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to clear history',
      error: error.message
    });
  }
});

/**
 * GET /api/chat/suggestions
 * Get query suggestions
 */
router.get('/suggestions', (req, res) => {
  res.json({
    success: true,
    suggestions: {
      liveStatus: [
        'Where is train 12301?',
        'Track Rajdhani Express',
        'Is 12951 running on time?'
      ],
      trainSearch: [
        'Trains from Delhi to Mumbai',
        'Find train 12001',
        'Shatabdi Express details'
      ],
      timetable: [
        'Schedule of 12301',
        'Rajdhani timetable',
        'Route of Duronto Express'
      ],
      stationInfo: [
        'Trains at NDLS',
        'Arrivals at Mumbai Central',
        'Departures at Howrah'
      ],
      delayAnalysis: [
        'Delay analysis of 12301',
        'Why do trains get delayed?',
        'Is Rajdhani usually on time?'
      ]
    }
  });
});

/**
 * Generate a simple session ID
 */
function generateSessionId() {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export default router;

