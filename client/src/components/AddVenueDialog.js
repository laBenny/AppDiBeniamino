import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Alert,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { venuesAPI, uploadAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const AddVenueDialog = ({ open, onClose, location, onVenueAdded }) => {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    category: 'Restaurant',
    description: '',
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      setError('You must be logged in to add a venue');
      return;
    }

    if (!location) {
      setError('Location is required. Please enable location services.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Upload photo if provided
      let photoUrl = '';
      if (photo) {
        const photoFormData = new FormData();
        photoFormData.append('image', photo);
        const uploadResponse = await uploadAPI.uploadImage(photoFormData);
        photoUrl = uploadResponse.data.url;
      }

      // Create venue
      const venueData = {
        ...formData,
        lat: location.lat,
        lng: location.lng,
        photoUrl,
      };

      const response = await venuesAPI.create(venueData);
      
      setSuccess('Venue added successfully! You earned 100 points! 🎉');
      
      if (onVenueAdded) {
        onVenueAdded(response.data);
      }

      // Reset form
      setTimeout(() => {
        setFormData({
          name: '',
          address: '',
          category: 'Restaurant',
          description: '',
        });
        setPhoto(null);
        setPhotoPreview(null);
        setSuccess('');
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add venue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Add New Venue
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Venue Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            margin="normal"
            required
            helperText="Full address of the venue"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Category</InputLabel>
            <Select
              name="category"
              value={formData.category}
              label="Category"
              onChange={handleChange}
            >
              <MenuItem value="Restaurant">Restaurant</MenuItem>
              <MenuItem value="Bar">Bar</MenuItem>
              <MenuItem value="Cafe">Cafe</MenuItem>
              <MenuItem value="Fast Food">Fast Food</MenuItem>
              <MenuItem value="Pub">Pub</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Description (optional)"
            name="description"
            value={formData.description}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={2}
            inputProps={{ maxLength: 500 }}
          />

          <Box sx={{ mt: 2, mb: 2 }}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="venue-photo-upload"
              type="file"
              onChange={handlePhotoChange}
            />
            <label htmlFor="venue-photo-upload">
              <Button
                variant="outlined"
                component="span"
                startIcon={<PhotoCameraIcon />}
                fullWidth
              >
                {photo ? 'Change Photo' : 'Add Photo (Optional)'}
              </Button>
            </label>
          </Box>

          {photoPreview && (
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <img
                src={photoPreview}
                alt="Preview"
                style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8 }}
              />
            </Box>
          )}

          {location && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Location: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || success !== ''}
        >
          {loading ? 'Adding...' : 'Add Venue (Earn 100 pts)'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVenueDialog;
