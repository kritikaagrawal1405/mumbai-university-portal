import React, { useState } from 'react';
import {
  Container,
  Paper,
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Card,
  CardContent,
  Divider,
  Alert,
  CircularProgress,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  Add,
  Delete,
  School,
  TrendingUp,
  Person
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm({
    defaultValues: {
      academicLevel: user?.profile?.academicLevel || '',
      gpa: user?.profile?.gpa || '',
      interests: user?.profile?.interests || [],
      preferredMajors: user?.profile?.preferredMajors || [],
      testScores: {
        sat: user?.profile?.testScores?.sat || '',
        act: user?.profile?.testScores?.act || '',
        gre: user?.profile?.testScores?.gre || '',
        gmat: user?.profile?.testScores?.gmat || ''
      }
    }
  });

  const [interests, setInterests] = useState(user?.profile?.interests || []);
  const [preferredMajors, setPreferredMajors] = useState(user?.profile?.preferredMajors || []);
  const [newInterest, setNewInterest] = useState('');
  const [newMajor, setNewMajor] = useState('');

  const academicLevels = [
    { value: 'high_school', label: 'High School Student' },
    { value: 'undergraduate', label: 'Undergraduate Student' },
    { value: 'graduate', label: 'Graduate Student' },
    { value: 'other', label: 'Other' }
  ];

  const handleEdit = () => {
    setIsEditing(true);
    reset({
      academicLevel: user?.profile?.academicLevel || '',
      gpa: user?.profile?.gpa || '',
      testScores: {
        sat: user?.profile?.testScores?.sat || '',
        act: user?.profile?.testScores?.act || '',
        gre: user?.profile?.testScores?.gre || '',
        gmat: user?.profile?.testScores?.gmat || ''
      }
    });
    setInterests(user?.profile?.interests || []);
    setPreferredMajors(user?.profile?.preferredMajors || []);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setError('');
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');

    const profileData = {
      ...data,
      interests,
      preferredMajors
    };

    const result = await updateProfile(profileData);
    
    if (result.success) {
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleAddInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (interest) => {
    setInterests(interests.filter(i => i !== interest));
  };

  const handleAddMajor = () => {
    if (newMajor.trim() && !preferredMajors.includes(newMajor.trim())) {
      setPreferredMajors([...preferredMajors, newMajor.trim()]);
      setNewMajor('');
    }
  };

  const handleRemoveMajor = (major) => {
    setPreferredMajors(preferredMajors.filter(m => m !== major));
  };

  const handlePasswordChange = async (data) => {
    setLoading(true);
    const result = await changePassword(data.currentPassword, data.newPassword);
    
    if (result.success) {
      setPasswordDialogOpen(false);
      toast.success('Password changed successfully!');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const getAcademicLevelLabel = (level) => {
    return academicLevels.find(l => l.value === level)?.label || 'Not specified';
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Profile Settings
      </Typography>

      <Grid container spacing={3}>
        {/* Personal Information */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Personal Information</Typography>
                {!isEditing && (
                  <IconButton onClick={handleEdit}>
                    <Edit />
                  </IconButton>
                )}
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Name</Typography>
                <Typography variant="h6">{user?.firstName} {user?.lastName}</Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Email</Typography>
                <Typography variant="h6">{user?.email}</Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Phone</Typography>
                <Typography variant="h6">{user?.phone || 'Not provided'}</Typography>
              </Box>
              
              <Button
                variant="outlined"
                onClick={() => setPasswordDialogOpen(true)}
                sx={{ mt: 2 }}
              >
                Change Password
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Academic Profile */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Academic Profile</Typography>
                {!isEditing && (
                  <IconButton onClick={handleEdit}>
                    <Edit />
                  </IconButton>
                )}
              </Box>
              
              {isEditing ? (
                <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                  {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                      {error}
                    </Alert>
                  )}
                  
                  <TextField
                    select
                    fullWidth
                    label="Academic Level"
                    {...register('academicLevel')}
                    SelectProps={{ native: true }}
                    sx={{ mb: 2 }}
                  >
                    <option value="">Select Academic Level</option>
                    {academicLevels.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </TextField>
                  
                  <TextField
                    fullWidth
                    label="GPA"
                    type="number"
                    step="0.01"
                    min="0"
                    max="4"
                    {...register('gpa', { 
                      min: { value: 0, message: 'GPA must be at least 0' },
                      max: { value: 4, message: 'GPA must be at most 4' }
                    })}
                    sx={{ mb: 2 }}
                  />
                  
                  <Typography variant="subtitle2" gutterBottom>
                    Test Scores
                  </Typography>
                  
                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="SAT"
                        type="number"
                        {...register('testScores.sat')}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="ACT"
                        type="number"
                        {...register('testScores.act')}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="GRE"
                        type="number"
                        {...register('testScores.gre')}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="GMAT"
                        type="number"
                        {...register('testScores.gmat')}
                      />
                    </Grid>
                  </Grid>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Typography variant="subtitle2" gutterBottom>
                    Interests
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <TextField
                      size="small"
                      placeholder="Add interest"
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                    />
                    <Button onClick={handleAddInterest} disabled={!newInterest.trim()}>
                      <Add />
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {interests.map((interest, index) => (
                      <Chip
                        key={index}
                        label={interest}
                        onDelete={() => handleRemoveInterest(interest)}
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                  
                  <Typography variant="subtitle2" gutterBottom>
                    Preferred Majors
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <TextField
                      size="small"
                      placeholder="Add major"
                      value={newMajor}
                      onChange={(e) => setNewMajor(e.target.value)}
                    />
                    <Button onClick={handleAddMajor} disabled={!newMajor.trim()}>
                      <Add />
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {preferredMajors.map((major, index) => (
                      <Chip
                        key={index}
                        label={major}
                        onDelete={() => handleRemoveMajor(major)}
                        color="secondary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                  
                  <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<Save />}
                      disabled={loading}
                    >
                      {loading ? <CircularProgress size={20} /> : 'Save'}
                    </Button>
                    <Button
                      onClick={handleCancel}
                      startIcon={<Cancel />}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Box>
              ) : (
                <Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Academic Level</Typography>
                    <Typography variant="h6">
                      {getAcademicLevelLabel(user?.profile?.academicLevel)}
                    </Typography>
                  </Box>
                  
                  {user?.profile?.gpa && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">GPA</Typography>
                      <Typography variant="h6">{user.profile.gpa}</Typography>
                    </Box>
                  )}
                  
                  {user?.profile?.testScores && Object.values(user.profile.testScores).some(score => score) && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>Test Scores</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {user.profile.testScores.sat && (
                          <Chip label={`SAT: ${user.profile.testScores.sat}`} color="primary" />
                        )}
                        {user.profile.testScores.act && (
                          <Chip label={`ACT: ${user.profile.testScores.act}`} color="primary" />
                        )}
                        {user.profile.testScores.gre && (
                          <Chip label={`GRE: ${user.profile.testScores.gre}`} color="primary" />
                        )}
                        {user.profile.testScores.gmat && (
                          <Chip label={`GMAT: ${user.profile.testScores.gmat}`} color="primary" />
                        )}
                      </Box>
                    </Box>
                  )}
                  
                  {user?.profile?.interests?.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>Interests</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {user.profile.interests.map((interest, index) => (
                          <Chip key={index} label={interest} color="primary" variant="outlined" />
                        ))}
                      </Box>
                    </Box>
                  )}
                  
                  {user?.profile?.preferredMajors?.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>Preferred Majors</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {user.profile.preferredMajors.map((major, index) => (
                          <Chip key={index} label={major} color="secondary" variant="outlined" />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Password Change Dialog */}
      <Dialog open={passwordDialogOpen} onClose={() => setPasswordDialogOpen(false)}>
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit(handlePasswordChange)} sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Current Password"
              type="password"
              {...register('currentPassword', { required: 'Current password is required' })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="New Password"
              type="password"
              {...register('newPassword', { 
                required: 'New password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' }
              })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Confirm New Password"
              type="password"
              {...register('confirmPassword', {
                required: 'Please confirm your new password',
                validate: value => value === watch('newPassword') || 'Passwords do not match'
              })}
            />
            {errors.currentPassword && (
              <Alert severity="error" sx={{ mt: 1 }}>
                {errors.currentPassword.message}
              </Alert>
            )}
            {errors.newPassword && (
              <Alert severity="error" sx={{ mt: 1 }}>
                {errors.newPassword.message}
              </Alert>
            )}
            {errors.confirmPassword && (
              <Alert severity="error" sx={{ mt: 1 }}>
                {errors.confirmPassword.message}
              </Alert>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPasswordDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleSubmit(handlePasswordChange)}
            variant="contained"
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : 'Change Password'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Profile;
