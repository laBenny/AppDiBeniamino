import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  ToggleButtonGroup,
  ToggleButton,
  Paper,
  Fab,
} from '@mui/material';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MapIcon from '@mui/icons-material/Map';
import ViewListIcon from '@mui/icons-material/ViewList';
import AddIcon from '@mui/icons-material/Add';
import { productsAPI } from '../services/api';
import MapView from '../components/MapView';
import AddVenueDialog from '../components/AddVenueDialog';
import { useAuth } from '../context/AuthContext';

const SearchPage = () => {
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const [sortBy, setSortBy] = useState('price');
  const [category, setCategory] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [addVenueDialogOpen, setAddVenueDialogOpen] = useState(false);

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await productsAPI.search(
        searchQuery,
        location?.lat,
        location?.lng,
        5000,
        category,
        sortBy
      );
      setProducts(response.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleMarkerClick = (product) => {
    // Scroll to the product card or show details
    console.log('Clicked product:', product);
  };

  const handleVenueAdded = (newVenue) => {
    console.log('New venue added:', newVenue);
    // Optionally refresh the search or show the new venue
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Search for Food or Drinks
      </Typography>

      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={5}>
            <TextField
              fullWidth
              label="What are you looking for?"
              placeholder="e.g., Coca-Cola, Coffee, Pizza..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Beverage">Beverage</MenuItem>
                <MenuItem value="Food">Food</MenuItem>
                <MenuItem value="Alcohol">Alcohol</MenuItem>
                <MenuItem value="Dessert">Dessert</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="price">Lowest Price</MenuItem>
                <MenuItem value="newest">Newest</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Search'}
            </Button>
          </Grid>

          <Grid item xs={12} md={1}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => newMode && setViewMode(newMode)}
              fullWidth
            >
              <ToggleButton value="list" aria-label="list view">
                <ViewListIcon />
              </ToggleButton>
              <ToggleButton value="map" aria-label="map view">
                <MapIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Grid>
        </Grid>

        {location && (
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
            <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
            <Typography variant="body2">
              Searching within 5km of your location
            </Typography>
          </Box>
        )}
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && products.length === 0 && searchQuery && (
        <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
          No results found. Try a different search term.
        </Typography>
      )}

      {/* Map View */}
      {viewMode === 'map' && products.length > 0 && location && (
        <Paper sx={{ p: 2, mb: 4 }}>
          <MapView
            center={[location.lat, location.lng]}
            zoom={13}
            products={products}
            onMarkerClick={handleMarkerClick}
          />
        </Paper>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {product.photo?.url && (
                  <CardMedia
                    component="img"
                    height="140"
                    image={product.photo.url}
                    alt={product.name}
                  />
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    {product.name}
                  </Typography>
                  <Typography variant="h5" color="primary" gutterBottom>
                    €{product.price.amount.toFixed(2)}
                  </Typography>
                  <Chip label={product.category} size="small" sx={{ mb: 1 }} />
                  
                  {product.venue && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        <LocationOnIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                        {product.venue.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {product.venue.address}
                      </Typography>
                    </Box>
                  )}

                  <Button
                    component={Link}
                    to={`/venue/${product.venue._id}`}
                    size="small"
                    sx={{ mt: 2 }}
                  >
                    View Venue
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Floating Action Button to Add Venue */}
      {isAuthenticated && (
        <Fab
          color="primary"
          aria-label="add venue"
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
          onClick={() => setAddVenueDialogOpen(true)}
        >
          <AddIcon />
        </Fab>
      )}

      {/* Add Venue Dialog */}
      <AddVenueDialog
        open={addVenueDialogOpen}
        onClose={() => setAddVenueDialogOpen(false)}
        location={location}
        onVenueAdded={handleVenueAdded}
      />
    </Container>
  );
};

export default SearchPage;
