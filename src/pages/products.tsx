import React from 'react';
import Head from 'next/head';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Products - MediTrack Pro</title>
      </Head>
      <Navbar />
      <main className="flex-grow container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Products</h1>
        <p>List of products will go here.</p>
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
