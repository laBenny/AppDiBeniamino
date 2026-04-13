import React from 'react';
import { Container, Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const HomePage = () => (
  <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
    <Box textAlign="center" sx={{ mb: 6 }}>
      <Typography variant="h2" gutterBottom color="primary" fontWeight="bold">
        Find the Best Prices Near You
      </Typography>
      <Typography variant="h5" color="text.secondary" gutterBottom sx={{ mb: 4 }}>
        Discover affordable bars and restaurants powered by community collaboration
      </Typography>
      <Button 
        component={Link} 
        to="/search" 
        variant="contained" 
        color="primary" 
        size="large"
        startIcon={<SearchIcon />}
        sx={{ mt: 2, px: 4, py: 1.5 }}
      >
        Start Searching
      </Button>
    </Box>

    <Grid container spacing={4} sx={{ mt: 4 }}>
      <Grid item xs={12} md={4}>
        <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
          <CardContent>
            <SearchIcon color="primary" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Search & Compare
            </Typography>
            <Typography color="text.secondary">
              Find the lowest prices for your favorite food and drinks nearby
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={4}>
        <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
          <CardContent>
            <LocationOnIcon color="secondary" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Contribute & Earn
            </Typography>
            <Typography color="text.secondary">
              Share prices with photos and locations to earn points
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={4}>
        <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
          <CardContent>
            <EmojiEventsIcon sx={{ color: 'gold', fontSize: 60, mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Win Prizes
            </Typography>
            <Typography color="text.secondary">
              Weekly prizes worth over €1,000 for top contributors
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>

    <Box sx={{ mt: 6, p: 4, bgcolor: 'primary.light', borderRadius: 2, textAlign: 'center' }}>
      <Typography variant="h4" color="white" gutterBottom>
        How It Works
      </Typography>
      <Typography variant="body1" color="white" sx={{ maxWidth: 800, mx: 'auto' }}>
        Search for any food or drink, see real-time prices from nearby venues, 
        upload photos and prices to help others, and earn points for every contribution. 
        The more you contribute, the more you earn!
      </Typography>
    </Box>
  </Container>
);

export default HomePage;
