import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, useLocation } from 'react-router-dom';
import App from './App';
import { store } from './store';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import './index.css';

function BookingProviderByRoute({ children }) {
  const { pathname } = useLocation();
  return <BookingProvider key={pathname}>{children}</BookingProvider>;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AuthProvider>
          <BookingProviderByRoute>
            <App />
          </BookingProviderByRoute>
        </AuthProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);