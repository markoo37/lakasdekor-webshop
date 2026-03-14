export type Product = {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
  stock: number
  is_active: boolean
  category_id: number | null
  created_at: string
}

export const useProducts = () => {
  const { $supabase } = useNuxtApp()

  const getProducts = async (): Promise<Product[]> => {
    const { data, error } = await $supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      throw error
    }

    return data ?? []
  }

  return { getProducts }
}