import '../styles/globals.css';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }) {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Component {...pageProps} />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#fff',
            color: '#2A1520',
            fontFamily: 'Jost, sans-serif',
            fontSize: '0.9rem',
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(139,26,94,0.15)',
            border: '1px solid #F9C6DC',
          },
          success: { iconTheme: { primary: '#C4456A', secondary: '#FDE8F0' } },
          error:   { iconTheme: { primary: '#e74c3c', secondary: '#fff' } },
        }}
      />
    </>
  );
}
