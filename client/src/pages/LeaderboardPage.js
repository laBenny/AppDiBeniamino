import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  Box,
  CircularProgress,
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { usersAPI } from '../services/api';

const LeaderboardPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await usersAPI.getLeaderboard();
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const getLevelColor = (level) => {
    switch (level) {
      case 'Platinum': return 'primary';
      case 'Gold': return 'warning';
      case 'Silver': return 'default';
      default: return 'error';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <EmojiEventsIcon sx={{ fontSize: 60, color: 'gold', mb: 2 }} />
        <Typography variant="h4" gutterBottom>
          Leaderboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Top contributors and their points
        </Typography>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Rank</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Level</TableCell>
              <TableCell align="right">Points</TableCell>
              <TableCell align="right">Contributions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user._id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {index === 0 && <EmojiEventsIcon sx={{ color: 'gold', mr: 1 }} />}
                    {index === 1 && <EmojiEventsIcon sx={{ color: 'silver', mr: 1 }} />}
                    {index === 2 && <EmojiEventsIcon sx={{ color: '#CD7F32', mr: 1 }} />}
                    {index + 1}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                      {user.username[0].toUpperCase()}
                    </Avatar>
                    {user.username}
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip label={user.level} color={getLevelColor(user.level)} size="small" />
                </TableCell>
                <TableCell align="right">
                  <strong>{user.points.toLocaleString()}</strong>
                </TableCell>
                <TableCell align="right">
                  {user.contributions.venues + user.contributions.updates}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default LeaderboardPage;
