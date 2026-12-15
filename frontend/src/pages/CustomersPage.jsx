import { Link } from 'react-router-dom'
import Loading from '../components/Loading'
import PageHeader from '../components/PageHeader'
import { useStore } from '../context/StoreContext'

export default function CustomersPage() {
  const { customers, orders, loading } = useStore()

  return (
    <>
      <PageHeader eyebrow="PEOPLE" title="Customers" description="Customers and their order history." />
      {loading ? <Loading /> : customers.length === 0 ? (
        <div className="panel empty-state">No customers yet.</div>
      ) : (
        <section className="customer-list" aria-label="Customers">
          {customers.map((customer) => {
            const customerOrders = orders.filter((order) => String(order.customer?.id) === String(customer.id))

            return (
              <article className="customer-card" key={customer.id}>
                <div className="avatar">{customer.name.slice(0, 1).toUpperCase()}</div>
                <div className="customer-main"><h2>{customer.name}</h2><p>{customer.email}</p></div>
                <div className="customer-orders"><strong>{customerOrders.length}</strong><span>{customerOrders.length === 1 ? 'order' : 'orders'}</span></div>
                <Link className="button button-quiet" to={`/orders?customer=${customer.id}`}>View orders</Link>
              </article>
            )
          })}
        </section>
      )}
    </>
  )
}
