import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api'

const StoreContext = createContext(null)

async function getAllPages(path) {
  const firstResponse = await api.get(path)
  const records = firstResponse.data.data ?? firstResponse.data
  const lastPage = firstResponse.data.meta?.last_page ?? 1

  for (let page = 2; page <= lastPage; page += 1) {
    const nextResponse = await api.get(path, { params: { page } })
    records.push(...(nextResponse.data.data ?? nextResponse.data))
  }

  return records
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [customers, setCustomers] = useState([])
  const [orders, setOrders] = useState([])
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function refresh() {
    setLoading(true)
    setError('')

    try {
      const [productList, categoryList, customerList, orderList, dashboardResponse] = await Promise.all([
        getAllPages('/products'),
        getAllPages('/categories'),
        getAllPages('/users'),
        getAllPages('/orders'),
        api.get('/dashboard'),
      ])

      setProducts(productList)
      setCategories(categoryList)
      setCustomers(customerList)
      setOrders(orderList)
      setDashboard(dashboardResponse.data)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not connect to the Laravel API.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  async function deleteProduct(productId) {
    await api.delete(`/products/${productId}`)
    await refresh()
  }

  async function saveProduct(productId, formData) {
    if (productId) {
      formData.append('_method', 'PUT')
      await api.post(`/products/${productId}`, formData)
    } else {
      await api.post('/products', formData)
    }

    await refresh()
  }

  return (
    <StoreContext.Provider value={{
      products,
      categories,
      customers,
      orders,
      dashboard,
      loading,
      error,
      refresh,
      deleteProduct,
      saveProduct,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}
