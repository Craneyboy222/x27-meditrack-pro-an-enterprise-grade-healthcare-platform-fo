import React from 'react';
import Head from 'next/head';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const OrdersPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Orders - MediTrack Pro</title>
      </Head>
      <Navbar />
      <main className="flex-grow container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Orders</h1>
        <p>List of orders will go here.</p>
      </main>
      <Footer />
    </div>
  );
};

export default OrdersPage;
