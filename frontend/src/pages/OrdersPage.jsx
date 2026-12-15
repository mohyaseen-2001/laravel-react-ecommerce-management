import { Link, useSearchParams } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'
import { useStore } from '../context/StoreContext'

function money(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(Number(value || 0))
}

export default function OrdersPage() {
  const { orders, loading } = useStore()
  const [searchParams] = useSearchParams()
  const customerId = searchParams.get('customer')
  const shownOrders = customerId ? orders.filter((order) => String(order.customer?.id) === customerId) : orders

  return (
    <>
      <PageHeader eyebrow="SALES" title={customerId ? 'Customer orders' : 'Orders'} description={`${shownOrders.length} orders ${customerId ? 'for this customer' : 'in your store'}.`} />
      {loading ? <Loading /> : shownOrders.length === 0 ? (
        <div className="panel empty-state">No orders found.</div>
      ) : (
        <section className="panel">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Status</th><th>Total</th><th /></tr></thead>
              <tbody>
                {shownOrders.map((order) => (
                  <tr key={order.id}>
                    <td><span className="order-number">#{order.id}</span></td>
                    <td>{order.customer?.name ?? 'Customer removed'}</td>
                    <td>{order.items?.length ?? 0}</td>
                    <td><span className={`status-pill status-${order.status}`}>{order.status}</span></td>
                    <td className="table-price">{money(order.total)}</td>
                    <td><Link className="small-link" to={`/orders/${order.id}`}>Details</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  )
}
