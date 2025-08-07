import React from 'react';
import { CircularProgress, Backdrop, Typography } from '@mui/material';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  open: boolean;
  message?: string;
  size?: number;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  open,
  message = "Loading...",
  size = 60,
  className
}) => {
  return (
    <Backdrop 
      sx={{ 
        color: '#fff', 
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(2px)'
      }} 
      open={open}
      className={cn("flex flex-col items-center justify-center", className)}
    >
      <div className="flex flex-col items-center space-y-4 bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
        <CircularProgress 
          color="inherit" 
          size={size}
          thickness={4}
          sx={{
            animation: 'spin 1s linear infinite',
          }}
        />
        <Typography 
          variant="h6" 
          sx={{ 
            mt: 2,
            fontSize: { xs: '1rem', sm: '1.25rem' },
            fontWeight: 'medium',
            textAlign: 'center',
            color: 'white',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
          }}
        >
          {message}
        </Typography>
      </div>
    </Backdrop>
  );
};

interface InlineLoadingSpinnerProps {
  message?: string;
  size?: number;
  className?: string;
}

export const InlineLoadingSpinner: React.FC<InlineLoadingSpinnerProps> = ({
  message = "Loading...",
  size = 40,
  className
}) => {
  return (
    <div className={cn("flex flex-col items-center justify-center p-8", className)}>
      <CircularProgress 
        size={size}
        thickness={4}
        sx={{
          color: '#003E71',
          mb: 2
        }}
      />
      <Typography 
        variant="body1" 
        sx={{ 
          fontSize: { xs: '0.875rem', sm: '1rem' },
          color: '#666',
          textAlign: 'center'
        }}
      >
        {message}
      </Typography>
    </div>
  );
};

export default LoadingSpinner;
