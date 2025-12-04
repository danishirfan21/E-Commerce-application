import '@testing-library/jest-dom';

// Mock environment variables
process.env.VITE_API_URL = 'http://localhost:8000/api';
process.env.VITE_STRIPE_PUBLISHABLE_KEY = 'pk_test_mock_key';
