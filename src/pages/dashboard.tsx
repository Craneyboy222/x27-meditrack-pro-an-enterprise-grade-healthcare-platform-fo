import React from 'react';
import Head from 'next/head';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { DashboardWidgets } from '../components/DashboardWidgets';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Dashboard - MediTrack Pro</title>
      </Head>
      <Navbar />
      <main className="flex-grow container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <DashboardWidgets />
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
