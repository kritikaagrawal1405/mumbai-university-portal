"use client"

import { useState, useEffect, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Bot, User } from "lucide-react"

// Function to convert markdown-like bold syntax to JSX
const formatMessage = (content) => {
  if (!content) return content;
  
  // Split by ** markers
  const parts = content.split('**');
  return parts.map((part, index) => {
    // Every odd index part is between ** markers
    if (index % 2 === 1 && index > 0) {
      return <strong key={index}>{part}</strong>;
    }
    return part;
  });
};

export default function ChatBot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m your admission assistant. How can I help you today?',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const createConversation = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/chat/conversations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: 'New Chat' }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setConversationId(data._id)
        return data._id
      } else {
        console.error('Failed to create conversation:', response.status, response.statusText)
      }
    } catch (error) {
      console.error('Network error creating conversation:', error)
    }
    return null
  }

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date()
    }

    // Add user message to chat
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      // Ensure we have a conversation ID
      let convId = conversationId
      if (!convId) {
        convId = await createConversation()
        if (!convId) {
          throw new Error('Failed to create conversation')
        }
        setConversationId(convId)
      }

      // Send message to chatbot API
      const response = await fetch(`http://localhost:5000/api/chat/conversations/${convId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: userMessage.content }),
      })

      if (response.ok) {
        const data = await response.json()
        
        // Add bot response to chat
        const botMessage = {
          id: Date.now() + 1,
          role: 'assistant',
          content: data.aiMessage.content,
          timestamp: new Date()
        }
        
        setMessages(prev => [...prev, botMessage])
      } else {
        const errorText = await response.text()
        console.error('API error:', response.status, errorText)
        throw new Error(`Failed to get response from chatbot: ${response.status} ${errorText}`)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      
      // Add error message to chat
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again. (' + error.message + ')',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center">
          <Bot className="mr-2 h-5 w-5" />
          AI Admission Assistant
        </CardTitle>
        <CardDescription>
          Get instant answers to admission queries
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`mx-2 rounded-lg px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-university-blue text-white'
                        : 'bg-muted'
                    }`}
                  >
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                      {formatMessage(message.content)}
                    </div>
                    <div className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="mx-2 rounded-lg px-4 py-3 bg-muted">
                    <div className="flex items-center">
                      <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce mr-1"></div>
                      <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce mr-1 delay-100"></div>
                      <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              placeholder="Ask about admissions, courses, cutoffs..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="flex-1"
            />
            <Button 
              onClick={sendMessage} 
              disabled={!inputMessage.trim() || isLoading}
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}