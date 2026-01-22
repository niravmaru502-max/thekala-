
import { Product, Category } from './types';

export const STORE_INFO = {
  name: 'THE KAALA',
  location: 'Morbi, Gujarat, India',
  address: 'Premium Men\'s Fashion Hub, Near Sky Mall, Morbi - 363641',
  phone: '+91 98765 43210',
  email: 'contact@thekaala.com',
  deliveryMsg: 'Standard 2-3 day delivery in Morbi area. Free shipping on orders over ₹1499.'
};

export const CATEGORIES: Category[] = [
  'T-Shirts', 'Shirts', 'Jeans', 'Formal Wear', 'Casual Wear', 'Winter Collection', 'Accessories'
];

export const MATERIALS = ['Egyptian Cotton', 'Linen', 'Merino Wool', 'Denim', 'Silk Blend'];
export const STYLES = ['Slim Fit', 'Oversized', 'Tailored', 'Regular', 'Athletic'];
export const OCCASIONS = ['Business', 'Casual', 'Wedding', 'Night Out', 'Loungewear'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Onyx Shirt',
    price: 1899,
    category: 'Shirts',
    material: 'Egyptian Cotton',
    style: 'Tailored',
    occasion: 'Business',
    description: 'Premium tailored black shirt made from 100% Egyptian cotton. Perfect for formal evenings.',
    images: ['https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&w=800&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy'],
    stock: 15,
    rating: 4.8,
    reviewsCount: 24,
    featured: true
  },
  {
    id: '2',
    name: 'Stealth Bomber Jacket',
    price: 3499,
    category: 'Winter Collection',
    material: 'Nylon Blend',
    style: 'Regular',
    occasion: 'Casual',
    description: 'Lightweight, windproof bomber jacket in slate gray. Minimalist aesthetic for the modern man.',
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80'],
    sizes: ['M', 'L', 'XL'],
    colors: ['Slate Gray', 'Pitch Black'],
    stock: 8,
    rating: 4.9,
    reviewsCount: 12,
    featured: true
  },
  {
    id: '3',
    name: 'Classic Charcoal Chinos',
    price: 2199,
    category: 'Formal Wear',
    material: 'Cotton Twill',
    style: 'Slim Fit',
    occasion: 'Business',
    description: 'Versatile charcoal chinos with a slim fit. Ideal for office or smart-casual outings.',
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80'],
    sizes: ['30', '32', '34', '36'],
    colors: ['Charcoal', 'Olive'],
    stock: 20,
    rating: 4.5,
    reviewsCount: 45,
    featured: true
  },
  {
    id: '4',
    name: 'Obsidian Oversized Tee',
    price: 999,
    category: 'T-Shirts',
    material: 'Egyptian Cotton',
    style: 'Oversized',
    occasion: 'Casual',
    description: 'Heavyweight cotton oversized tee in deep obsidian. Urban streetwear essentials.',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Obsidian'],
    stock: 50,
    rating: 4.7,
    reviewsCount: 89,
    featured: true
  },
  ...Array.from({ length: 16 }).map((_, i) => ({
    id: `${i + 6}`,
    name: `${['Premium', 'Essential', 'Vintage', 'Modern'][i % 4]} ${['Polo', 'Blazer', 'Shorts', 'Hoodie'][i % 4]}`,
    price: 799 + (i * 150),
    category: CATEGORIES[i % CATEGORIES.length],
    material: MATERIALS[i % MATERIALS.length],
    style: STYLES[i % STYLES.length],
    occasion: OCCASIONS[i % OCCASIONS.length],
    description: 'High-quality garment designed for comfort and style. Exclusively available at THE KAALA.',
    images: [`https://picsum.photos/seed/tk${i + 6}/800/1000`],
    sizes: ['M', 'L', 'XL'],
    colors: ['Black', 'Dark Blue', 'Steel'],
    stock: 25,
    rating: 4.0 + (Math.random() * 1),
    reviewsCount: Math.floor(Math.random() * 100),
    featured: false
  }))
];
