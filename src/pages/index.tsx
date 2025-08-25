import React from 'react';
import Head from 'next/head';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>MediTrack Pro - Home</title>
        <meta name="description" content="Welcome to MediTrack Pro, the leading healthcare management platform." />
      </Head>
      <Navbar />
      <main className="flex-grow container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mt-10">Welcome to MediTrack Pro</h1>
        <p className="text-center mt-4">Manage your healthcare operations efficiently and securely.</p>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
