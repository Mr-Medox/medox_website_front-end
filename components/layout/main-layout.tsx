import React from 'react';
import Head from 'next/head';
import Header from './header';
import Footer from './footer';
import ErrorBoundary from '../error-boundary';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  noIndex?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  title = 'Portfolio Website - Professional Web Developer',
  description = 'Professional web developer specializing in Laravel, React, and modern web technologies. View my portfolio and get in touch for your next project.',
  keywords = 'web developer, laravel, react, portfolio, web development, full stack developer',
  image = '/og-image.jpg',
  url,
  noIndex = false,
}) => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourwebsite.com';
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:site_name" content="Portfolio Website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={fullUrl} />
        
        {/* Robots */}
        {noIndex && <meta name="robots" content="noindex,nofollow" />}
        
        {/* Additional meta tags */}
        <meta name="author" content="Your Name" />
        <meta name="theme-color" content="#2563eb" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      
      <ErrorBoundary>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </>
  );
};

export default MainLayout;
