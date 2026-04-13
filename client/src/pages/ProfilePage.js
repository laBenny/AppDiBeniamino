import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  Avatar,
  Chip,
  Card,
  CardContent,
  LinearProgress,
  CircularProgress,
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AddLocationIcon from '@mui/icons-material/AddLocation';
import UpdateIcon from '@mui/icons-material/Update';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';

const ProfilePage = () => {
  const { isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        const response = await usersAPI.getProfile();
        setProfile(response.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated]);

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h5" textAlign="center">
          Please log in to view your profile
        </Typography>
      </Container>
    );
  }

  const getNextLevelPoints = (currentLevel) => {
    switch (currentLevel) {
      case 'Bronze': return 1000;
      case 'Silver': return 5000;
      case 'Gold': return 10000;
      default: return 0;
    }
  };

  const nextLevelPoints = getNextLevelPoints(profile?.level);
  const progress = nextLevelPoints > 0 ? (profile?.points / nextLevelPoints) * 100 : 100;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: 'primary.main',
              fontSize: '2rem',
              mr: 3,
            }}
          >
            {profile?.username[0].toUpperCase()}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" gutterBottom>
              {profile?.username}
            </Typography>
            <Chip
              label={profile?.level}
              color="primary"
              sx={{ mr: 1 }}
            />
            <Chip
              icon={<EmojiEventsIcon />}
              label={`${profile?.points.toLocaleString()} points`}
              color="secondary"
            />
          </Box>
        </Box>

        {nextLevelPoints > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Progress to {profile?.level === 'Bronze' ? 'Silver' : profile?.level === 'Silver' ? 'Gold' : 'Platinum'}
            </Typography>
            <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
            <Typography variant="caption" color="text.secondary">
              {profile?.points} / {nextLevelPoints} points
            </Typography>
          </Box>
        )}

        <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2 }}>
          Contributions
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <AddLocationIcon color="primary" sx={{ fontSize: 40 }} />
                <Typography variant="h4" color="primary">
                  {profile?.contributions.venues}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Venues Added
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <UpdateIcon color="secondary" sx={{ fontSize: 40 }} />
                <Typography variant="h4" color="secondary">
                  {profile?.contributions.updates}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Price Updates
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <PhotoCameraIcon color="action" sx={{ fontSize: 40 }} />
                <Typography variant="h4">
                  {profile?.contributions.photos}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Photos Uploaded
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {profile?.badges && profile.badges.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Badges
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {profile.badges.map((badge, index) => (
                <Chip key={index} label={badge.name} variant="outlined" />
              ))}
            </Box>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default ProfilePage;
