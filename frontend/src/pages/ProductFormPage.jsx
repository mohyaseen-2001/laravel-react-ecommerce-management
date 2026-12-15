import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'
import { useStore } from '../context/StoreContext'

const emptyForm = {
  name: '',
  slug: '',
  category_id: '',
  description: '',
  price: '',
  stock: '0',
}

function firstError(error) {
  const errors = error.response?.data?.errors
  if (errors) return Object.values(errors)[0]?.[0] || 'Please check the form fields.'
  return error.response?.data?.message || 'Could not save the product.'
}

export default function ProductFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, categories, loading, saveProduct } = useStore()
  const [form, setForm] = useState(emptyForm)
  const [image, setImage] = useState(null)
  const [currentImage, setCurrentImage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const product = products.find((item) => String(item.id) === id)

  useEffect(() => {
    if (id && product) {
      setForm({
        name: product.name,
        slug: product.slug,
        category_id: String(product.category?.id ?? product.category_id ?? ''),
        description: product.description ?? '',
        price: product.price,
        stock: String(product.stock ?? 0),
      })
      setCurrentImage(product.image_url ?? '')
    }
  }, [id, product])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaving(true)

    const formData = new FormData()
    Object.entries(form).forEach(([key, value]) => formData.append(key, value))
    if (image) formData.append('image', image)

    try {
      await saveProduct(id, formData)
      navigate('/products')
    } catch (requestError) {
      setError(firstError(requestError))
    } finally {
      setSaving(false)
    }
  }

  if (loading && id && !product) return <Loading />
  if (id && !product && !loading) return <div className="panel empty-state">Product not found. <Link className="text-link" to="/products">Back to products</Link></div>

  return (
    <>
      <PageHeader
        eyebrow="CATALOG"
        title={id ? 'Edit product' : 'Add product'}
        description={id ? 'Update product details and its image.' : 'Add a product to your store catalog.'}
        action={<Link className="button button-quiet" to="/products">← Back to products</Link>}
      />
      <form className="panel product-form" onSubmit={handleSubmit}>
        {error && <div className="notice notice-error" role="alert">{error}</div>}
        <div className="form-grid">
          <label>Product name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label>Slug<input required value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} placeholder="product-name" /></label>
          <label>Category<select required value={form.category_id} onChange={(event) => setForm({ ...form, category_id: event.target.value })}><option value="">Choose a category</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
          <label>Price (EGP)<input required type="number" min="0" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label>
          <label>Stock<input required type="number" min="0" step="1" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /></label>
          <label className="full-width">Description<textarea rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <label className="full-width">Product image<input type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] ?? null)} /><small>JPG, PNG, WEBP. Maximum 2 MB.</small></label>
        </div>
        {currentImage && !image && <div className="current-image"><img src={currentImage} alt="Current product" /><span>Current image stays unless you choose a replacement.</span></div>}
        {image && <div className="selected-file">Selected: {image.name}</div>}
        <div className="form-footer"><Link className="button button-quiet" to="/products">Cancel</Link><button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : id ? 'Save changes' : 'Create product'}</button></div>
      </form>
    </>
  )
}
