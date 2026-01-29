'use client';

import * as React from 'react';
import Image from 'next/image';
import { products } from '@/lib/products';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { CartSheet } from '@/components/CartSheet';
import { OrderDialog } from '@/components/OrderDialog';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [isCartOpen, setCartOpen] = React.useState(false);
  const [isOrderDialogOpen, setOrderDialogOpen] = React.useState(false);
  const heroImage = getPlaceholderImage('hero');

  const handleCheckout = () => {
    setCartOpen(false);
    setOrderDialogOpen(true);
  };
  
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[80vh] bg-card">
           {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground bg-black/40 p-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
              Design Your Comfort Zone
            </h1>
            <p className="mt-4 max-w-2xl text-lg sm:text-xl">
              Discover unique furniture that speaks to your style. Modern, elegant, and built to last.
            </p>
            <Button size="lg" className="mt-8">
              Shop Collection <ArrowRight className="ml-2" />
            </Button>
          </div>
        </section>

        <section id="products" className="py-12 md:py-24">
          <div className="container">
            <h2 className="text-3xl font-bold tracking-tight text-center md:text-4xl font-headline">Our Collection</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 bg-card">
        <div className="container text-center text-card-foreground">
          <p>&copy; {new Date().getFullYear()} FurniGo. All rights reserved.</p>
        </div>
      </footer>
      <CartSheet open={isCartOpen} onOpenChange={setCartOpen} onCheckout={handleCheckout} />
      <OrderDialog open={isOrderDialogOpen} onOpenChange={setOrderDialogOpen} />
    </div>
  );
}
