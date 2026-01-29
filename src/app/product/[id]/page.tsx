
'use client';

import * as React from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/products';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { type Product } from '@/lib/types';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { Star, Plus, Minus, Package, Shield, Wrench, Ruler } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';
import { CartSheet } from '@/components/CartSheet';
import { OrderDialog } from '@/components/OrderDialog';

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params;
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [quantity, setQuantity] = React.useState(1);
  const [isCartOpen, setCartOpen] = React.useState(false);
  const [isOrderDialogOpen, setOrderDialogOpen] = React.useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: 'Added to cart',
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setOrderDialogOpen(true);
  };

  const galleryImages = product.images.map(imageId => getPlaceholderImage(imageId)).filter(Boolean);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1 py-8 md:py-12">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column: Image Gallery */}
            <div className="w-full">
              <Carousel className="w-full">
                <CarouselContent>
                  {galleryImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="aspect-square w-full relative overflow-hidden rounded-lg">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={`${product.name} - image ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            </div>

            {/* Right Column: Product Info */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-sm font-medium text-primary">{product.category}</span>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">{product.name}</h1>
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.round(product.rating) ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviewsCount} reviews)</span>
                </div>
              </div>
              
              <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus />
                  </Button>
                  <span className="w-12 text-center text-lg font-medium">{quantity}</span>
                  <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                    <Plus />
                  </Button>
                </div>
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>Add to Cart</Button>
              </div>

              <Separator />

              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-base font-medium">Product Details</AccordionTrigger>
                  <AccordionContent>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Ruler/> Dimensions: {product.dimensions.length}"L x {product.dimensions.width}"W x {product.dimensions.height}"H</li>
                      <li className="flex items-center gap-2"><Package/> Material: {product.material}</li>
                      <li className="flex items-center gap-2">Brand: {product.brand}</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-base font-medium">Care & Assembly</AccordionTrigger>
                  <AccordionContent>
                     <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2"><Wrench/> <strong>Assembly:</strong> {product.assemblyDetails}</li>
                        <li className="flex items-start gap-2"><strong>Care:</strong> {product.careInstructions}</li>
                     </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-base font-medium">Warranty</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><Shield/> {product.warranty}</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight">Customer Reviews</h2>
            <Separator className="my-4"/>
            <div className="text-center py-12 bg-card rounded-lg">
                <p className="text-muted-foreground">No reviews yet. Be the first to review {product.name}!</p>
            </div>
          </div>

        </div>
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
