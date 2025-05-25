import React from 'react';
// import './App.css';


const LeftSide = () => {
  return (
    <section className="left-side">
      <div className="hero-content">
        <h1>
          Transform Your Data into{' '}
          <span className="highlight">Intelligent Insights</span>
        </h1>
        <h3>
          Easily generate AI-powered, interactive dashboards with just a few
          clicks! Our AI Report Generator transforms raw data into meaningful
          insights, helping you make data-driven decisions effortlessly.
        </h3>
        <dt style={{ fontWeight: '600' }}>How It Works:</dt>
        <ol className="ordered">
          <li>
            <span
              style={{ color: 'black', fontSize: 'large', fontWeight: '600' }}
            >
              Upload Your Data -
            </span>{' '}
            Drag and drop CSV, XLS, or XLSX files to get started.
          </li>
          <li>
            <span
              style={{ color: 'black', fontSize: 'large', fontWeight: '600' }}
            >
              Describe Your Ideal Dashboard –
            </span>{' '}
            Specify the prompt for any instructions you want AI to consider.
          </li>
          <li>
            <span
              style={{ color: 'black', fontSize: 'large', fontWeight: '600' }}
            >
              Let AI Do the Work –
            </span>{' '}
            Our intelligent system creates an optimized dashboard tailored to
            your needs.
          </li>
        </ol>
      </div>
      <div className="feature-grid">
        <div className="feature-card">
          <svg
            className="icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <path d="M12 20V10"></path>
            <path d="M18 20V4"></path>
            <path d="M6 20v-8"></path>
          </svg>
          <h3>Advanced Analytics</h3>
          <p>
            Transform your data into actionable insights with AI-powered
            visualizations
          </p>
        </div>
        <div className="feature-card">
          <svg
            className="icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <path d="M12 3v19"></path>
            <path d="M5 8h14"></path>
            <path d="M5 16h14"></path>
          </svg>
          <h3>Multiple Data Sources</h3>
          <p>Support for CSV, Excel, and various other data formats</p>
        </div>
        <div className="feature-card">
          <svg
            className="icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <h3>Real-Time Processing</h3>
          <p>Get instant analysis and visualization of your data</p>
        </div>
        <div className="feature-card">
          <svg
            className="icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          <h3>Secure Analysis</h3>
          <p>Your data is processed securely and never stored</p>
        </div>
      </div>
    </section>
  );
};

export default LeftSide;
