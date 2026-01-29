'use client';

import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { FurniGoIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import * as React from 'react';

type HeaderProps = {
  onCartClick: () => void;
};

export function Header({ onCartClick }: HeaderProps) {
  const { getCartItemCount } = useCart();
  const itemCount = getCartItemCount();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent"
    )}>
      <div className="container flex h-16 items-center">
        <a href="/" className="flex items-center gap-2 mr-auto">
          <FurniGoIcon className="h-6 w-6" />
          <span className="font-bold text-xl">FurniGo</span>
        </a>
        <nav className="hidden md:flex gap-4">
          <Button variant="ghost" asChild><a href="#products">Collection</a></Button>
          <Button variant="ghost">About</Button>
          <Button variant="ghost">Contact</Button>
        </nav>
        <Button variant="ghost" size="icon" className="relative ml-4" onClick={onCartClick} aria-label={`Open cart with ${itemCount} items`}>
          <ShoppingBag />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
              {itemCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
}
