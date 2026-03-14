/**
 * Frontend product type for mock data and UI. Aligns with Supabase product shape when you switch to API.
 */
export type MockProduct = {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
}
