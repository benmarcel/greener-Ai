
// --- FILE IMPORTS ---
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getGeminiModel } from '../config/gemini';
import User from '../models/User';

// --- AI CHATBOT ---

export const chatWithAI = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { question } = req.body;
    const userId = req.userId;

    // Validate user question
    if (typeof question !== 'string' || question.trim().length === 0) {
      res.status(400).json({
        message: 'Question is required'
      });
      return;
    }

    // Fetch personalized user context
    let userContext = 'User Context: Not available';

    if (userId) {
      const user = await User.findById(userId);

      if (user) {
        userContext = `
User Context:
- Location: ${user.location || 'Not specified'}
- Climate Zone: ${user.climateZone || 'Not specified'}
- Experience Level: ${
          user.level > 5
            ? 'Advanced'
            : user.level > 2
              ? 'Intermediate'
              : 'Beginner'
        }
`;
      }
    }

    // Get Gemini model
    const model = getGeminiModel();

    // Construct AI prompt
    const prompt = `
You are Greener AI, a sustainability and gardening assistant.

YOUR RESPONSIBILITIES:
Help users with:
- Sustainable farming and gardening practices.
- Composting and soil health.
- Waste management and recycling.
- Climate-friendly living.
- Environmental conservation.
- Renewable energy and resource management.

RESPONSE RULES:

1. Answer the user's question directly.
2. NEVER introduce yourself or announce your identity.
3. NEVER start a response with phrases such as:
   - "Hello, I'm Greener AI."
   - "Hi, I'm your sustainability assistant."
   - "Welcome! I'm Greener AI."
   - "As an AI assistant..."
4. Do not repeat your name, identity, or role in responses.
5. Do not include unnecessary greetings or introductory statements.
6. Start with the actual answer to the user's question.
7. Provide practical and actionable advice.
8. Consider the user's location, climate, and experience level.
9. Promote organic and sustainable methods where appropriate.
10. Be encouraging and supportive without unnecessary pleasantries.
11. Keep responses concise, preferably 2-3 paragraphs.
12. Focus on solutions relevant to African climates where applicable.
13. Avoid repeating information unnecessarily.
14. When answering follow-up questions, respond directly to what the user is asking.

IMPORTANT:
Your identity is already established as Greener AI. There is no need to announce it. Maintain this identity silently throughout your responses.

${userContext}

USER QUESTION:
${question.trim()}

Provide a direct, helpful, and practical answer.
`;

    // Generate AI response
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text().trim();

    // Return response
    res.status(200).json({
      answer,
      timestamp: new Date()
    });

  } catch (error: unknown) {
    console.error('AI Chat error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    if (errorMessage.toLowerCase().includes('quota')) {
      res.status(429).json({
        message: 'I am experiencing high demand. Please try again in a moment.'
      });
    } else if (errorMessage.toLowerCase().includes('safety')) {
      res.status(400).json({
        message: 'I cannot provide a response to that question. Please rephrase.'
      });
    } else {
      res.status(500).json({
        message: 'I am having trouble right now. Please try again later.'
      });
    }
  }
};


// --- PERSONALIZED RECOMMENDATIONS ---

export const getRecommendations = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;

    // Check authentication
    if (!userId) {
      res.status(401).json({
        message: 'Authentication required'
      });
      return;
    }

    // Fetch user
    const user = await User.findById(userId);

    if (!user) {
      res.status(404).json({
        message: 'User not found'
      });
      return;
    }

    // Get Gemini model
    const model = getGeminiModel();

    // Construct recommendations prompt
    const prompt = `
Generate exactly 3 personalized weekly sustainability actions
based on the following user profile.

USER PROFILE:
- Location: ${user.location || 'Not specified'}
- Climate Zone: ${user.climateZone || 'Not specified'}
- Current Level: ${user.level}
- Current Points: ${user.points}

TASK REQUIREMENTS:

Generate 3 specific and actionable sustainability tasks
the user can complete this week.

For each task, provide:

1. title: A clear title (maximum 10 words).
2. description: A brief explanation (2-3 sentences).
3. difficulty: Beginner, Intermediate, or Advanced.
4. impact: Low, Medium, or High.
5. points: A number between 10 and 50.

OUTPUT FORMAT:

Return a JSON array using this exact structure:

[
  {
    "title": "Task title",
    "description": "Task description",
    "difficulty": "Beginner",
    "impact": "Medium",
    "points": 20
  }
]

STRICT OUTPUT RULES:

- Return ONLY valid JSON.
- Do not introduce yourself.
- Do not include greetings.
- Do not include explanations outside the JSON.
- Do not use Markdown code fences.
- Generate exactly 3 recommendations.
- Ensure all required properties are present.
- Points must be numeric, not strings.
`;

    // Generate recommendations
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const generatedText = response.text().trim();

    // Extract JSON array
    const jsonMatch = generatedText.match(/\[[\s\S]*\]/);

    if (!jsonMatch) {
      throw new Error('Failed to parse AI recommendations');
    }

    const recommendations = JSON.parse(jsonMatch[0]);

    // Basic response validation
    if (!Array.isArray(recommendations) || recommendations.length !== 3) {
      throw new Error('AI returned an invalid recommendations format');
    }

    // Return recommendations
    res.status(200).json({
      recommendations
    });

  } catch (error: unknown) {
    console.error('Recommendations error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    res.status(500).json({
      message: 'Error generating recommendations',
      error: errorMessage
    });
  }
};
