import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { ClinicDataProvider } from './context/ClinicDataContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ClinicDataProvider>
          <AuthProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </AuthProvider>
        </ClinicDataProvider>
      </LanguageProvider>
    </MotionConfig>
  </StrictMode>
);
