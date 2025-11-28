import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Avatar,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  IconButton
} from '@mui/material';
import {
  Chat,
  School,
  TrendingUp,
  Person,
  Add,
  Message,
  Star,
  ArrowForward
} from '@mui/icons-material';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [quickActions] = useState([
    { title: 'Start New Chat', description: 'Ask questions about college admissions', icon: <Chat />, action: () => navigate('/chat') },
    { title: 'Explore Colleges', description: 'Find colleges that match your profile', icon: <School />, action: () => navigate('/chat') },
    { title: 'Update Profile', description: 'Complete your academic profile', icon: <Person />, action: () => navigate('/profile') }
  ]);

  const { data: conversations, isLoading: conversationsLoading } = useQuery(
    'conversations',
    () => axios.get('/api/chat/conversations').then(res => res.data),
    { refetchOnWindowFocus: false }
  );

  const { data: recommendations, isLoading: recommendationsLoading } = useQuery(
    'recommendations',
    () => axios.get('/api/chat/recommendations').then(res => res.data),
    { refetchOnWindowFocus: false }
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getAcademicLevelText = (level) => {
    const levels = {
      'high_school': 'High School Student',
      'undergraduate': 'Undergraduate Student',
      'graduate': 'Graduate Student',
      'other': 'Other'
    };
    return levels[level] || 'Not specified';
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          {getGreeting()}, {user?.firstName}! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome to your personalized college admission assistant. Let's help you find the perfect college match.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Summary */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <Person />
                </Avatar>
                <Box>
                  <Typography variant="h6">Your Profile</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {getAcademicLevelText(user?.profile?.academicLevel)}
                  </Typography>
                </Box>
              </Box>
              
              {user?.profile?.gpa && (
                <Box sx={{ mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">GPA</Typography>
                  <Typography variant="h6">{user.profile.gpa}</Typography>
                </Box>
              )}
              
              {user?.profile?.preferredMajors?.length > 0 && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Preferred Majors
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {user.profile.preferredMajors.slice(0, 3).map((major, index) => (
                      <Chip key={index} label={major} size="small" />
                    ))}
                    {user.profile.preferredMajors.length > 3 && (
                      <Chip label={`+${user.profile.preferredMajors.length - 3} more`} size="small" />
                    )}
                  </Box>
                </Box>
              )}
              
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Person />}
                onClick={() => navigate('/profile')}
              >
                Complete Profile
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                {quickActions.map((action, index) => (
                  <Grid item xs={12} sm={4} key={index}>
                    <Paper
                      sx={{
                        p: 2,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: 2
                        }
                      }}
                      onClick={action.action}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        {action.icon}
                        <Typography variant="subtitle1" sx={{ ml: 1 }}>
                          {action.title}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {action.description}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Conversations */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Recent Conversations</Typography>
                <Button
                  size="small"
                  startIcon={<Add />}
                  onClick={() => navigate('/chat')}
                >
                  New Chat
                </Button>
              </Box>
              
              {conversationsLoading ? (
                <Typography>Loading conversations...</Typography>
              ) : conversations?.length > 0 ? (
                <List>
                  {conversations.slice(0, 3).map((conversation) => (
                    <ListItem
                      key={conversation._id}
                      button
                      onClick={() => navigate(`/chat/${conversation._id}`)}
                      sx={{ borderRadius: 1, mb: 1 }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          <Message />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={conversation.title}
                        secondary={`${conversation.messages?.length || 0} messages`}
                      />
                      <IconButton size="small">
                        <ArrowForward />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Box textAlign="center" py={3}>
                  <Typography color="text.secondary">
                    No conversations yet. Start your first chat!
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Chat />}
                    onClick={() => navigate('/chat')}
                    sx={{ mt: 2 }}
                  >
                    Start Chatting
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* College Recommendations */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                College Recommendations
              </Typography>
              
              {recommendationsLoading ? (
                <Typography>Loading recommendations...</Typography>
              ) : recommendations?.recommendations?.length > 0 ? (
                <List>
                  {recommendations.recommendations.slice(0, 3).map((college, index) => (
                    <ListItem key={college._id || index} sx={{ borderRadius: 1, mb: 1 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'secondary.main' }}>
                          <School />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={college.name}
                        secondary={`${college.location?.city}, ${college.location?.state}`}
                      />
                      <Chip
                        label={`${(college.academics?.acceptanceRate * 100)?.toFixed(1)}% acceptance`}
                        size="small"
                        color="primary"
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Box textAlign="center" py={3}>
                  <Typography color="text.secondary">
                    Complete your profile to get personalized recommendations
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<Person />}
                    onClick={() => navigate('/profile')}
                    sx={{ mt: 2 }}
                  >
                    Complete Profile
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
