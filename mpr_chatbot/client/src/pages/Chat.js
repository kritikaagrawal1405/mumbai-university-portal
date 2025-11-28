import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Paper,
  Box,
  TextField,
  IconButton,
  Typography,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Drawer,
  CircularProgress
} from '@mui/material';
import {
  Send,
  Menu,
  Add,
  Chat as ChatIcon
} from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import toast from 'react-hot-toast';

const Chat = () => {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isSending, setIsSending] = useState(false);
  
  const messagesEndRef = useRef(null);

  // Fetch conversations
  const { isLoading: conversationsLoading } = useQuery(
    'conversations',
    () => axios.get('/api/chat/conversations').then(res => res.data),
    {
      onSuccess: (data) => {
        setConversations(data);
        if (data.length > 0 && !conversationId) {
          navigate(`/chat/${data[0]._id}`);
        }
      }
    }
  );

  // Fetch specific conversation
  const { isLoading: conversationLoading } = useQuery(
    ['conversation', conversationId],
    () => axios.get(`/api/chat/conversations/${conversationId}`).then(res => res.data),
    {
      enabled: !!conversationId,
      onSuccess: (data) => {
        setCurrentConversation(data);
      }
    }
  );

  // Create new conversation mutation
  const createConversationMutation = useMutation(
    () => axios.post('/api/chat/conversations', { title: 'New Chat' }),
    {
      onSuccess: (response) => {
        const newConversation = response.data;
        setConversations(prev => [newConversation, ...prev]);
        navigate(`/chat/${newConversation._id}`);
        toast.success('New conversation created!');
      },
      onError: () => {
        toast.error('Failed to create conversation');
      }
    }
  );

  // Send message mutation
  const sendMessageMutation = useMutation(
    (messageData) => axios.post(`/api/chat/conversations/${conversationId}/messages`, { content: messageData }),
    {
      onMutate: () => {
        setIsSending(true);
      },
      onSuccess: (response) => {
        const data = response.data;
        
        // Update current conversation with new messages and title
        setCurrentConversation(data.conversation);
        
        // Update conversations list if title changed
        if (data.conversation.title) {
          setConversations(prev => 
            prev.map(conv => 
              conv._id === conversationId 
                ? { ...conv, title: data.conversation.title, messages: data.conversation.messages }
                : conv
            )
          );
        }
        
        setIsSending(false);
        toast.success('Message sent!');
      },
      onError: (error) => {
        console.error('Error sending message:', error);
        setIsSending(false);
        toast.error('Failed to send message');
      }
    }
  );

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentConversation?.messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    // Validate message content
    const messageContent = message.trim();
    if (!messageContent || !conversationId || isSending) {
      return;
    }

    setMessage('');
    sendMessageMutation.mutate(messageContent);
  };

  const handleCreateConversation = () => {
    createConversationMutation.mutate();
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (conversationsLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#f7f7f8' }}>
      {/* Sidebar */}
      <Drawer
        variant="persistent"
        open={sidebarOpen}
        sx={{
          width: 260,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 260,
            bgcolor: '#171717',
            color: 'white',
            borderRight: 'none'
          }
        }}
      >
        <Box sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Button
            variant="outlined"
            startIcon={<Add />}
            fullWidth
            onClick={handleCreateConversation}
            disabled={createConversationMutation.isLoading}
            sx={{
              mb: 2,
              color: 'white',
              borderColor: 'rgba(255,255,255,0.2)',
              '&:hover': {
                borderColor: 'rgba(255,255,255,0.4)',
                bgcolor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            {createConversationMutation.isLoading ? 'Creating...' : 'New Chat'}
          </Button>
          
          <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
            <List sx={{ p: 0 }}>
              {conversations.map((conversation) => (
                <ListItem key={conversation._id} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    selected={conversation._id === conversationId}
                    onClick={() => {
                      navigate(`/chat/${conversation._id}`);
                    }}
                    sx={{
                      borderRadius: 1,
                      color: 'rgba(255,255,255,0.7)',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)'
                      },
                      '&.Mui-selected': {
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: 'white'
                      }
                    }}
                  >
                    <ListItemText
                      primary={conversation.title}
                      secondary={`${conversation.messages?.length || 0} messages`}
                      secondaryTypographyProps={{ color: 'rgba(255,255,255,0.5)' }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>
      </Drawer>

      {/* Main Chat Area */}
      <Box sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column',
        ml: sidebarOpen ? 0 : 0,
        transition: 'margin 0.3s ease'
      }}>
        {/* Chat Header */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 2, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            bgcolor: 'white',
            borderBottom: '1px solid #e5e5e5'
          }}
        >
          <IconButton 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            sx={{ 
              display: sidebarOpen ? 'none' : 'flex',
              color: '#666'
            }}
          >
            <Menu />
          </IconButton>
          <Typography variant="h6" sx={{ color: '#333', fontWeight: 600 }}>
            {currentConversation?.title || 'ChatBot'}
          </Typography>
        </Paper>

        {/* Messages */}
        <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
          {conversationLoading ? (
            <Box display="flex" justifyContent="center" alignItems="center" height="100%">
              <CircularProgress />
            </Box>
          ) : currentConversation?.messages?.length > 0 ? (
            <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
              {currentConversation.messages.map((msg, index) => (
                <Box
                  key={index}
                  sx={{
                    mb: 4,
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 2,
                      p: 3,
                      borderRadius: 2,
                      bgcolor: msg.role === 'user' ? '#f0f0f0' : 'white',
                      border: msg.role === 'assistant' ? '1px solid #e5e5e5' : 'none'
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: msg.role === 'user' ? '#10a37f' : '#19c37d',
                        width: 32,
                        height: 32,
                        fontSize: '14px'
                      }}
                    >
                      {msg.role === 'user' ? 'U' : 'AI'}
                    </Avatar>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => (
                            <Typography sx={{ mb: 1, color: '#333', lineHeight: 1.6 }}>
                              {children}
                            </Typography>
                          ),
                          code: ({ children }) => (
                            <Box component="code" sx={{ 
                              bgcolor: '#f1f1f1', 
                              p: 0.5, 
                              borderRadius: 1,
                              fontSize: '0.9em'
                            }}>
                              {children}
                            </Box>
                          )
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                      <Typography variant="caption" sx={{ color: '#666', mt: 1 }}>
                        {formatTime(msg.timestamp)}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}              
              <div ref={messagesEndRef} />
            </Box>
          ) : (
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              height="100%"
              textAlign="center"
              sx={{ maxWidth: 600, mx: 'auto', p: 3 }}
            >
              <ChatIcon sx={{ fontSize: 64, color: '#10a37f', mb: 2 }} />
              <Typography variant="h5" sx={{ color: '#333', fontWeight: 600, mb: 1 }}>
                Welcome to ChatBot
              </Typography>
              <Typography variant="body1" sx={{ color: '#666' }}>
                Start a conversation and ask me anything!
              </Typography>
            </Box>
          )}
        </Box>

        {/* Message Input */}
        <Box sx={{ p: 3, bgcolor: 'white', borderTop: '1px solid #e5e5e5' }}>
          <Box 
            component="form" 
            onSubmit={handleSendMessage} 
            sx={{ 
              display: 'flex', 
              gap: 2,
              maxWidth: 800,
              mx: 'auto'
            }}
          >
            <TextField
              fullWidth
              placeholder="Message ChatBot..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(e);
                }
              }}
              disabled={!conversationId}
              multiline
              maxRows={4}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  bgcolor: '#f7f7f8',
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#10a37f'
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#10a37f'
                  }
                }
              }}
            />
            <IconButton
              type="submit"
              disabled={!message.trim() || !conversationId || isSending}
              sx={{
                bgcolor: '#10a37f',
                color: 'white',
                '&:hover': {
                  bgcolor: '#0d8c6d'
                },
                '&:disabled': {
                  bgcolor: '#ccc'
                }
              }}
            >
              {isSending ? <CircularProgress size={20} color="inherit" /> : <Send />}
            </IconButton>
          </Box>
        </Box>
      </Box>

    </Box>
  );
};

export default Chat;
