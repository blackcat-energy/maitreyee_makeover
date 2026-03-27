import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Seema Majumdar — Professional Makeup Artist & Salon Owner with 15+ years of experience. Bridal makeup, hairdos, and beauty transformations in a warm, homely environment." />
        <meta property="og:title" content="Seema Majumdar — Beauty Artist" />
        <meta property="og:description" content="Curating beauty that feels authentically you." />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
        {/* Preload fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&family=Noto+Sans+Bengali:wght@300;400;500&family=Noto+Sans+Devanagari:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
