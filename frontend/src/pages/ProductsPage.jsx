import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'
import { useStore } from '../context/StoreContext'

function money(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(Number(value || 0))
}

export default function ProductsPage() {
  const { products, loading, deleteProduct } = useStore()
  const [search, setSearch] = useState('')
  const [deleteError, setDeleteError] = useState('')
  const visibleProducts = useMemo(() => products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase())
  ), [products, search])

  async function handleDelete(product) {
    if (!window.confirm(`Delete ${product.name}?`)) return

    try {
      setDeleteError('')
      await deleteProduct(product.id)
    } catch (error) {
      setDeleteError(error.response?.data?.message || 'Could not delete this product.')
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="CATALOG"
        title="Products"
        description={`${products.length} products in your catalog.`}
        action={<Link className="button button-primary" to="/products/new"><span aria-hidden="true">＋</span> Add product</Link>}
      />
      <div className="toolbar">
        <label className="search-box"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products…" /></label>
        <span className="toolbar-count">Showing {visibleProducts.length}</span>
      </div>
      {deleteError && <div className="notice notice-error" role="alert">{deleteError}</div>}
      {loading ? <Loading /> : visibleProducts.length === 0 ? (
        <div className="panel empty-state">No products found.</div>
      ) : (
        <section className="product-grid" aria-label="Products">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                {product.image_url ? <img src={product.image_url} alt={product.name} /> : <span aria-hidden="true">◈</span>}
                <span className={`stock-pill ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
              </div>
              <div className="product-body">
                <span className="category-label">{product.category?.name ?? 'Uncategorized'}</span>
                <h2>{product.name}</h2>
                <p className="product-summary">{product.description || 'No description provided.'}</p>
                <div className="product-bottom"><strong>{money(product.price)}</strong><span>SKU · {product.slug}</span></div>
                <div className="product-actions">
                  <Link className="button button-quiet" to={`/products/${product.id}/edit`}>Edit</Link>
                  <button className="button button-danger-quiet" type="button" onClick={() => handleDelete(product)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </>
  )
}
