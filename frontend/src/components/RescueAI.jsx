import React, { useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'

const RescueAI = () => {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [conversationId, setConversationId] = useState('')
  const [loading, setLoading] = useState(false)

  if (!user) return null

  const sendMessage = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setLoading(true)

    try {
      const res = await api.post('/api/ai/chat', { message: text, conversationId })
      if (res.data.conversationId) setConversationId(res.data.conversationId)
      setMessages((prev) => [...prev, { role: 'assistant', text: res.data.reply }])
    } catch (err) {
      const msg = err.response?.data?.message || 'Unable to reach RescueAI.'
      setMessages((prev) => [...prev, { role: 'assistant', text: msg }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow"
        >
          RescueAI Chat
        </button>
      ) : (
        <div className="w-80 sm:w-96 h-96 bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col">
          <div className="bg-emerald-700 text-white px-4 py-2.5 rounded-t-lg flex items-center justify-between">
            <span className="font-semibold text-sm">RescueAI Assistant</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs bg-white/20 px-2 py-0.5 rounded"
            >
              Close
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50 text-xs">
            {messages.length === 0 && (
              <p className="text-gray-500">
                Ask me how to donate surplus food, check available listings, or estimate servings.
              </p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded max-w-[85%] whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-emerald-700 text-white ml-auto'
                    : 'bg-white border border-gray-200 text-gray-800'
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-gray-400">Typing...</p>}
          </div>

          <form onSubmit={sendMessage} className="p-2 border-t border-gray-200 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 border border-gray-300 rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-emerald-700"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default RescueAI
