import type { MockProduct } from '~/types/product'

/**
 * Mock product data for the frontend. Replace with Supabase (useProducts) later.
 */
const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: 1,
    name: 'Ceramic Vase Set',
    slug: 'ceramic-vase-set',
    description: 'Minimalist ceramic vases in warm stone tones.',
    price: 12900,
    image_url: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80',
  },
  {
    id: 2,
    name: 'Linen Cushion Cover',
    slug: 'linen-cushion-cover',
    description: 'Soft linen cushion cover in natural beige.',
    price: 5900,
    image_url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&q=80',
  },
  {
    id: 3,
    name: 'Wooden Shelf Unit',
    slug: 'wooden-shelf-unit',
    description: 'Scandinavian-style wooden wall shelf.',
    price: 24900,
    image_url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
  },
  {
    id: 4,
    name: 'Table Lamp',
    slug: 'table-lamp',
    description: 'Soft-glowing table lamp with fabric shade.',
    price: 18900,
    image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
  },
  {
    id: 5,
    name: 'Woven Basket',
    slug: 'woven-basket',
    description: 'Hand-woven storage basket for living or bathroom.',
    price: 7900,
    image_url: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&q=80',
  },
  {
    id: 6,
    name: 'Cotton Throw Blanket',
    slug: 'cotton-throw-blanket',
    description: 'Lightweight cotton throw in soft grey.',
    price: 11900,
    image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
]

export function useMockProducts() {
  const getAll = (): MockProduct[] => [...MOCK_PRODUCTS]
  const getFeatured = (limit = 4): MockProduct[] => getAll().slice(0, limit)
  return { getAll, getFeatured }
}
