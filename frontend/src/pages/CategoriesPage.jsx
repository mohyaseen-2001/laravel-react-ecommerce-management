import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'
import { useStore } from '../context/StoreContext'

export default function CategoriesPage() {
  const { categories, products, loading } = useStore()

  return (
    <>
      <PageHeader eyebrow="CATALOG" title="Categories" description={`${categories.length} categories organize your products.`} />
      {loading ? <Loading /> : categories.length === 0 ? (
        <div className="panel empty-state">No categories yet.</div>
      ) : (
        <section className="category-grid" aria-label="Categories">
          {categories.map((category) => {
            const productCount = products.filter((product) => String(product.category?.id) === String(category.id)).length

            return (
              <article className="category-card" key={category.id}>
                <div className="category-image">
                  {category.image_url ? <img src={category.image_url} alt={category.name} /> : <span aria-hidden="true">◫</span>}
                </div>
                <div><h2>{category.name}</h2><p>{category.description || 'No description provided.'}</p><span className="category-count">{productCount} products</span></div>
              </article>
            )
          })}
        </section>
      )}
    </>
  )
}
