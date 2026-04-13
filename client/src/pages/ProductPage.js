import React from 'react';
import { Container, Typography } from '@mui/material';

const ProductPage = () => (
  <Container maxWidth="md" sx={{ mt: 4 }}>
    <Typography variant="h4" gutterBottom>
      Product Details
    </Typography>
    {/* Product details and price history will go here */}
  </Container>
);

export default ProductPage;
