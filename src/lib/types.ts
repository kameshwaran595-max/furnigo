
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  images: string[];
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  material: string;
  brand: string;
  rating: number;
  reviewsCount: number;
  careInstructions: string;
  warranty: string;
  assemblyDetails: string;
  category: 'Living Room' | 'Bedroom' | 'Office' | 'Dining';
};

export type CartItem = {
  product: Product;
  quantity: number;
};
