import { render, screen } from '@testing-library/react';

jest.mock('axios', () => ({
  __esModule: true,
  default: {
    get: jest.fn(() => Promise.resolve({ data: {} })),
    post: jest.fn(() => Promise.resolve({ data: {} })),
    put: jest.fn(() => Promise.resolve({ data: {} })),
    create: jest.fn(() => ({
      get: jest.fn(() => Promise.resolve({ data: {} })),
      post: jest.fn(() => Promise.resolve({ data: {} })),
      put: jest.fn(() => Promise.resolve({ data: {} })),
    })),
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
  },
}));

jest.mock('./hooks/useMetrics', () => () => ({
  totalUsers: 0,
  onlineUsers: 0,
}));

jest.mock('./socket', () => ({
  socket: {
    on: jest.fn(),
    off: jest.fn(),
    disconnect: jest.fn(),
  },
  reconnectSocket: jest.fn(),
}));

window.scrollTo = jest.fn();

import App from './App';

test('renders the home page', () => {
  render(<App />);
  expect(screen.getByText(/learn from peers, teach with purpose/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /how it works/i })).toHaveAttribute('href', '#how-it-works');
  expect(document.getElementById('how-it-works')).toBeInTheDocument();
});
