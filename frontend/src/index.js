import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.scss';
import App from './App';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter } from 'react-router-dom';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>

    <GoogleReCaptchaProvider
      reCaptchaKey="6LeNRbEsAAAAAO50RNG6VdxSUcEqKgAr7tdgmSBP"
      scriptProps={{
        async: true,
        defer: true,
        appendTo: "head"
      }}
    >

      <BrowserRouter>
        <App />
      </BrowserRouter>

    </GoogleReCaptchaProvider>

  </React.StrictMode>
);

reportWebVitals();
