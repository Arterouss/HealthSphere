'use client';

import { useState, useRef, useCallback } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface HealthState {
  sleep: string;
  water: string;
  calories: string;
  mood: string;
}

export default function AICoachDrawer({ healthState }: { healthState: HealthState }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hey! I'm your AI Wellness Coach 🧠✨\n\nI can see your current health stats and provide personalized advice on workouts, nutrition, sleep optimization, and more.\n\nTry asking me:\n• "What should I eat for dinner?"\n• "Create a workout plan for today"\n• "How can I improve my sleep?"`,
    },
  ]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  const sendMessage = useCallback(async () => {
    if (!input.trim() || streaming) return;

    const userMsg: Message = { role: 'user', content: input.trim() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setStreaming(true);
    scrollToBottom();

    // Add empty assistant message for streaming
    const assistantMsg: Message = { role: 'assistant', content: '' };
    setMessages([...updatedMessages, assistantMsg]);

    try {
      abortRef.current = new AbortController();

      const systemPrompt = `You are HealthSphere AI Wellness Coach. You analyze user's live health data and provide expert, personalized wellness advice. Be encouraging, specific, and actionable. Use emojis sparingly for warmth.

Current user health state:
- Sleep: ${healthState.sleep}
- Hydration: ${healthState.water}
- Calories consumed: ${healthState.calories}
- Mood: ${healthState.mood}

Based on this data, provide tailored recommendations. Keep responses concise but helpful.`;

      const res = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            ...updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          ],
        }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') continue;
              try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta?.content;
                if (delta) {
                  accumulated += delta;
                  setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { role: 'assistant', content: accumulated };
                    return updated;
                  });
                  scrollToBottom();
                }
              } catch {
                // Skip malformed lines
              }
            }
          }
        }
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: 'assistant',
            content: '⚠️ Unable to connect to AI service. Make sure the 9Router/TokenGo API is running at `localhost:20128` or configure `NEXT_PUBLIC_AI_ENDPOINT` in your environment.',
          };
          return updated;
        });
      }
    } finally {
      setStreaming(false);
      scrollToBottom();
    }
  }, [input, streaming, messages, healthState, scrollToBottom]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating AI Button */}
      <button
        className="ai-coach-fab"
        onClick={() => setOpen(true)}
        style={{ display: open ? 'none' : 'flex' }}
      >
        <Sparkles size={26} />
      </button>

      {/* Overlay */}
      <div className={`ai-drawer-overlay ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />

      {/* Drawer */}
      <div className={`ai-drawer ${open ? 'open' : ''}`}>
        <div className="ai-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--deep-lavender), var(--cyber-cyan))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Bot size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
                AI Wellness Coach
              </div>
              <div style={{ fontSize: 11, color: streaming ? 'var(--bio-lime)' : 'rgba(255,255,255,0.4)' }}>
                {streaming ? 'Thinking...' : 'Powered by DeepSeek'}
              </div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: 4 }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="ai-drawer-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`ai-message ${msg.role}`}>
              {msg.content || (
                <div className="loading-dots">
                  <span /><span /><span />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="ai-drawer-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your wellness coach..."
            disabled={streaming}
          />
          <button onClick={sendMessage} disabled={streaming || !input.trim()}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
