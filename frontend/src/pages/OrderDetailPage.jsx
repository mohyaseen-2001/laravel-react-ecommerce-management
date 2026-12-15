import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api'
import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'

function money(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(Number(value || 0))
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then((response) => setOrder(response.data.data ?? response.data))
      .catch((requestError) => setError(requestError.response?.status === 404 ? 'Order not found.' : 'Could not load this order.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loading />
  if (error || !order) return <div className="panel empty-state">{error || 'Order not found.'} <Link className="text-link" to="/orders">Back to orders</Link></div>

  return (
    <>
      <PageHeader eyebrow="SALES" title={`Order #${order.id}`} description={`Placed by ${order.customer?.name ?? 'a customer'}.`} action={<Link className="button button-quiet" to="/orders">← Back to orders</Link>} />
      <section className="order-summary-grid">
        <article className="panel order-summary"><span className="summary-label">Customer</span><strong>{order.customer?.name ?? 'Customer removed'}</strong><span>{order.customer?.email ?? ''}</span></article>
        <article className="panel order-summary"><span className="summary-label">Status</span><span className={`status-pill status-${order.status}`}>{order.status}</span></article>
        <article className="panel order-summary"><span className="summary-label">Order total</span><strong>{money(order.total)}</strong></article>
      </section>
      <section className="panel dashboard-panel">
        <div className="panel-heading"><div><h2>Order items</h2><p>Products and quantities included in this order.</p></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Product</th><th>Unit price</th><th>Quantity</th><th>Subtotal</th></tr></thead>
            <tbody>
              {order.items?.map((item) => (
                <tr key={item.id}><td>{item.product_name}</td><td>{money(item.unit_price)}</td><td>{item.quantity}</td><td className="table-price">{money(item.subtotal)}</td></tr>
              ))}
            </tbody>
            <tfoot><tr><th colSpan="3">Total</th><th className="table-price">{money(order.total)}</th></tr></tfoot>
          </table>
        </div>
      </section>
    </>
  )
}
