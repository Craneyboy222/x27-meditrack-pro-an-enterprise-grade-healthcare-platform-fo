import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { ErrorBoundary } from '../components/ErrorBoundary';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <Head>
        <title>MediTrack Pro</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="An enterprise-grade healthcare management system" />
      </Head>
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}

export default MyApp;
