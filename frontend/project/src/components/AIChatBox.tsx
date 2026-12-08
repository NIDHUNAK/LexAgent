import { useState } from 'react';
import { Send, Bot, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const suggestedQuestions = [
  'When can this agreement be terminated?',
  'What is the monthly rent?',
  'What happens if payment is delayed?',
  'Which clauses should I review carefully?',
];

export default function AIChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to get response');
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.answer
         .replace(/\*\*/g, '')
         .replace(/^\s*\*\s?/gm, ''),
      };

      setMessages((m) => [...m, aiMsg]);
    } catch (error) {
      console.error('Chat error:', error);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          'Sorry, I could not connect to LexAgent. Please make sure the backend server is running.',
      };

      setMessages((m) => [...m, aiMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 bg-[#1e3a5f] border-b border-slate-200">
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>

        <div>
          <h3 className="font-semibold text-white text-sm">
            Ask LexAgent About This Document
          </h3>

          <p className="text-white/60 text-xs">
            AI-powered document Q&A
          </p>
        </div>
      </div>

      <div className="p-5">

        {/* Suggested Questions */}
        {messages.length === 0 && (
          <div className="mb-4">

            <p className="text-xs text-slate-500 font-medium mb-2">
              Suggested questions:
            </p>

            <div className="flex flex-wrap gap-2">

              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-blue-50 hover:text-[#1e3a5f] border border-slate-200 hover:border-blue-200 rounded-full text-slate-600 transition-colors"
                >
                  {q}
                </button>
              ))}

            </div>
          </div>
        )}

        {/* Messages */}
        {messages.length > 0 && (
          <div className="space-y-4 mb-4 max-h-80 overflow-y-auto">

            {messages.map((msg) => (

              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.role === 'user' ? 'justify-end' : ''
                }`}
              >

                {/* AI Icon */}
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 bg-[#1e3a5f] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                )}

                {/* Message */}
                <div
                  className={`max-w-xs sm:max-w-md rounded-2xl px-4 py-3 text-sm ${
                    msg.role === 'user'
                      ? 'bg-[#1e3a5f] text-white rounded-tr-sm'
                      : 'bg-slate-100 text-slate-800 rounded-tl-sm'
                  }`}
                >

                  <p className="leading-relaxed whitespace-pre-wrap">
                    {msg.content.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1')}
                  </p>

                  {msg.role === 'assistant' && (
                    <p className="text-slate-400 text-xs mt-2 italic">
                      AI-generated explanation — not legal advice.
                    </p>
                  )}

                </div>

              </div>

            ))}

            {/* Loading */}
            {loading && (
              <div className="flex gap-3">

                <div className="w-7 h-7 bg-[#1e3a5f] rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>

                <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3">

                  <div className="flex gap-1 items-center h-4">

                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />

                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]" />

                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]" />

                  </div>

                </div>

              </div>
            )}

          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex gap-2"
        >

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your document..."
            className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="w-10 h-10 flex items-center justify-center bg-[#1e3a5f] text-white rounded-xl hover:bg-[#162d4a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>

        </form>

      </div>

    </div>
  );
}
