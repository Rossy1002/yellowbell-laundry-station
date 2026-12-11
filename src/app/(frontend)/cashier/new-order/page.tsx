import PageHeader from '../../dashboard/_components/PageHeader'
import NewOrderForm from '../_components/NewOrderForm'

export default function CashierNewOrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Counter POS Entry"
        title="New Laundry Order."
        description="Encode walk-in or free delivery laundry orders with automatic Yellowbell rate calculation."
      />
      <NewOrderForm />
    </>
  )
}