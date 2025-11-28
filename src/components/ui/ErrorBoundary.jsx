// ErrorBoundary.jsx
import React from 'react';
import { Typography, Button, Box } from '@mui/material';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // تحديث الحالة عند وقوع خطأ
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Error caught by boundary:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ textAlign: 'center', mt: 10 }}>
          <Typography variant="h5" color="error" gutterBottom>
            😢 حدث خطأ أثناء عرض هذا القسم.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {this.state.error?.message}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={this.handleReset}
          >
            🔄 إعادة المحاولة
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}
