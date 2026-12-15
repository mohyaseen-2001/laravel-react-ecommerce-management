import { Link } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'
import { useStore } from '../context/StoreContext'

function money(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(Number(value || 0))
}

export default function DashboardPage() {
  const { dashboard, loading } = useStore()

  if (loading && !dashboard) return <Loading />

  const cards = [
    { label: 'Total revenue', value: money(dashboard?.total_revenue), icon: '↗', color: 'violet' },
    { label: 'Orders', value: dashboard?.total_orders ?? 0, icon: '▤', color: 'blue' },
    { label: 'Products', value: dashboard?.total_products ?? 0, icon: '◈', color: 'orange' },
    { label: 'Customers', value: dashboard?.total_users ?? 0, icon: '♙', color: 'green' },
  ]

  return (
    <>
      <PageHeader eyebrow="OVERVIEW" title="Dashboard" description="A quick look at your store today." />
      <section className="stats-grid" aria-label="Store statistics">
        {cards.map((card) => (
          <article className="stat-card" key={card.label}>
            <div className={`stat-icon ${card.color}`}>{card.icon}</div>
            <p>{card.label}</p>
            <strong>{card.value}</strong>
          </article>
        ))}
      </section>

      <section className="panel dashboard-panel">
        <div className="panel-heading">
          <div><h2>Latest orders</h2><p>Recent orders and their totals</p></div>
          <Link className="text-link" to="/orders">All orders <span aria-hidden="true">→</span></Link>
        </div>
        {!dashboard?.latest_orders?.length ? (
          <div className="empty-state">No orders yet.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Total</th><th /></tr></thead>
              <tbody>
                {dashboard.latest_orders.map((order) => (
                  <tr key={order.id}>
                    <td><span className="order-number">#{order.id}</span></td>
                    <td>{order.customer?.name ?? 'Customer removed'}</td>
                    <td><span className={`status-pill status-${order.status}`}>{order.status}</span></td>
                    <td className="table-price">{money(order.total)}</td>
                    <td><Link className="small-link" to={`/orders/${order.id}`}>Details</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
