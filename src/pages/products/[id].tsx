import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Product Detail - MediTrack Pro</title>
      </Head>
      <Navbar />
      <main className="flex-grow container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Product Detail - {id}</h1>
        <p>Details for product {id} will go here.</p>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
