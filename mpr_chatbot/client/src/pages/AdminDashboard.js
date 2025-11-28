import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Tabs,
  Tab,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  People,
  Chat,
  School,
  TrendingUp,
  Visibility,
  Edit,
  Delete,
  Add,
  Refresh
} from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [collegeDialogOpen, setCollegeDialogOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const queryClient = useQueryClient();

  // Fetch dashboard statistics
  const { data: stats, isLoading: statsLoading } = useQuery(
    'admin-dashboard',
    () => axios.get('/api/admin/dashboard').then(res => res.data)
  );

  // Fetch users
  const { data: usersData, isLoading: usersLoading } = useQuery(
    ['admin-users', selectedTab],
    () => axios.get(`/api/admin/users?page=1&limit=20`).then(res => res.data),
    { enabled: selectedTab === 0 }
  );

  // Fetch conversations
  const { data: conversationsData, isLoading: conversationsLoading } = useQuery(
    ['admin-conversations', selectedTab],
    () => axios.get(`/api/admin/conversations?page=1&limit=20`).then(res => res.data),
    { enabled: selectedTab === 1 }
  );

  // Fetch colleges
  const { data: collegesData, isLoading: collegesLoading } = useQuery(
    ['admin-colleges', selectedTab],
    () => axios.get(`/api/admin/colleges?page=1&limit=20`).then(res => res.data),
    { enabled: selectedTab === 2 }
  );

  // Fetch analytics
  const { data: analyticsData, isLoading: analyticsLoading } = useQuery(
    'admin-analytics',
    () => axios.get('/api/admin/analytics').then(res => res.data)
  );

  // Delete user mutation
  const deleteUserMutation = useMutation(
    (userId) => axios.delete(`/api/admin/users/${userId}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('admin-users');
        toast.success('User deleted successfully');
      },
      onError: () => {
        toast.error('Failed to delete user');
      }
    }
  );

  // Delete college mutation
  const deleteCollegeMutation = useMutation(
    (collegeId) => axios.delete(`/api/admin/colleges/${collegeId}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('admin-colleges');
        toast.success('College deleted successfully');
      },
      onError: () => {
        toast.error('Failed to delete college');
      }
    }
  );

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setUserDialogOpen(true);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUserMutation.mutate(userId);
    }
  };

  const handleDeleteCollege = (collegeId) => {
    if (window.confirm('Are you sure you want to delete this college?')) {
      deleteCollegeMutation.mutate(collegeId);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  const getSatisfactionColor = (rating) => {
    if (rating >= 4) return 'success';
    if (rating >= 3) return 'warning';
    return 'error';
  };

  if (statsLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <People color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats?.totalUsers || 0}</Typography>
                  <Typography color="text.secondary">Total Users</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Chat color="secondary" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats?.totalConversations || 0}</Typography>
                  <Typography color="text.secondary">Conversations</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <School color="success" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats?.totalColleges || 0}</Typography>
                  <Typography color="text.secondary">Colleges</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="info" sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats?.newUsers || 0}</Typography>
                  <Typography color="text.secondary">New Users (30d)</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={selectedTab} onChange={handleTabChange}>
            <Tab label="Users" />
            <Tab label="Conversations" />
            <Tab label="Colleges" />
            <Tab label="Analytics" />
          </Tabs>
        </Box>

        <Box sx={{ p: 3 }}>
          {/* Users Tab */}
          {selectedTab === 0 && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Users</Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setUserDialogOpen(true)}
                >
                  Add User
                </Button>
              </Box>
              
              {usersLoading ? (
                <Box display="flex" justifyContent="center" p={3}>
                  <CircularProgress />
                </Box>
              ) : (
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Role</TableCell>
                        <TableCell>Joined</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {usersData?.users?.map((user) => (
                        <TableRow key={user._id}>
                          <TableCell>{user.firstName} {user.lastName}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Chip
                              label={user.role}
                              color={user.role === 'admin' ? 'error' : 'primary'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>{formatDate(user.createdAt)}</TableCell>
                          <TableCell>
                            <IconButton onClick={() => handleViewUser(user)}>
                              <Visibility />
                            </IconButton>
                            <IconButton onClick={() => handleDeleteUser(user._id)}>
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Box>
          )}

          {/* Conversations Tab */}
          {selectedTab === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>Recent Conversations</Typography>
              
              {conversationsLoading ? (
                <Box display="flex" justifyContent="center" p={3}>
                  <CircularProgress />
                </Box>
              ) : (
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>User</TableCell>
                        <TableCell>Title</TableCell>
                        <TableCell>Messages</TableCell>
                        <TableCell>Rating</TableCell>
                        <TableCell>Last Updated</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {conversationsData?.conversations?.map((conversation) => (
                        <TableRow key={conversation._id}>
                          <TableCell>
                            {conversation.userId?.firstName} {conversation.userId?.lastName}
                          </TableCell>
                          <TableCell>{conversation.title}</TableCell>
                          <TableCell>{conversation.messages?.length || 0}</TableCell>
                          <TableCell>
                            {conversation.satisfaction?.rating ? (
                              <Chip
                                label={`${conversation.satisfaction.rating}/5`}
                                color={getSatisfactionColor(conversation.satisfaction.rating)}
                                size="small"
                              />
                            ) : (
                              <Typography variant="body2" color="text.secondary">
                                No rating
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell>{formatDate(conversation.updatedAt)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Box>
          )}

          {/* Colleges Tab */}
          {selectedTab === 2 && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Colleges</Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setCollegeDialogOpen(true)}
                >
                  Add College
                </Button>
              </Box>
              
              {collegesLoading ? (
                <Box display="flex" justifyContent="center" p={3}>
                  <CircularProgress />
                </Box>
              ) : (
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Location</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Acceptance Rate</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {collegesData?.colleges?.map((college) => (
                        <TableRow key={college._id}>
                          <TableCell>{college.name}</TableCell>
                          <TableCell>{college.location?.city}, {college.location?.state}</TableCell>
                          <TableCell>
                            <Chip label={college.type} color="primary" size="small" />
                          </TableCell>
                          <TableCell>
                            {college.academics?.acceptanceRate 
                              ? `${(college.academics.acceptanceRate * 100).toFixed(1)}%`
                              : 'N/A'
                            }
                          </TableCell>
                          <TableCell>
                            <IconButton onClick={() => setSelectedCollege(college)}>
                              <Edit />
                            </IconButton>
                            <IconButton onClick={() => handleDeleteCollege(college._id)}>
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Box>
          )}

          {/* Analytics Tab */}
          {selectedTab === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom>Analytics</Typography>
              
              {analyticsLoading ? (
                <Box display="flex" justifyContent="center" p={3}>
                  <CircularProgress />
                </Box>
              ) : (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>User Registration Trends</Typography>
                        <ResponsiveContainer width="100%" height={300}>
                          <LineChart data={analyticsData?.userTrends || []}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="_id.day" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="count" stroke="#8884d8" />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>Conversation Trends</Typography>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={analyticsData?.conversationTrends || []}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="_id.day" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" fill="#82ca9d" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              )}
            </Box>
          )}
        </Box>
      </Card>

      {/* User Details Dialog */}
      <Dialog open={userDialogOpen} onClose={() => setUserDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>User Details</DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedUser.firstName} {selectedUser.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Email: {selectedUser.email}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Role: {selectedUser.role}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Joined: {formatDate(selectedUser.createdAt)}
              </Typography>
              {selectedUser.profile && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" gutterBottom>Profile Information</Typography>
                  <Typography variant="body2">
                    Academic Level: {selectedUser.profile.academicLevel || 'Not specified'}
                  </Typography>
                  {selectedUser.profile.gpa && (
                    <Typography variant="body2">
                      GPA: {selectedUser.profile.gpa}
                    </Typography>
                  )}
                  {selectedUser.profile.preferredMajors?.length > 0 && (
                    <Typography variant="body2">
                      Preferred Majors: {selectedUser.profile.preferredMajors.join(', ')}
                    </Typography>
                  )}
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUserDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminDashboard;
