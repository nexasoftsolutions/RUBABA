import { useState } from 'react'
import { BadgeCheck, CircleX, Clock3, ListChecks, ShieldCheck } from 'lucide-react'

const initialPayments = [
  {
    id: 'TREE-2026-00449',
    customer: 'Sana Tariq',
    amount: 'PKR 700',
    items: '2 Mango',
    tracker: 'track_sp_88412',
    phone: '+92 333 8812041',
    council: 'UC-51 Cavalry Ground',
    elapsed: '18 mins ago',
  },
  {
    id: 'TREE-2026-00445',
    customer: 'Taimoor Hassan',
    amount: 'PKR 500',
    items: '2 Neem',
    tracker: 'track_sp_88398',
    phone: '+92 300 7129940',
    council: 'UC-14 Gulberg III',
    elapsed: '34 mins ago',
  },
  {
    id: 'TREE-2026-00441',
    customer: 'Nadia Javed',
    amount: 'PKR 1,200',
    items: '4 Shisham',
    tracker: 'track_sp_88351',
    phone: '+92 322 6501189',
    council: 'UC-85 Model Town',
    elapsed: '52 mins ago',
  },
  {
    id: 'TREE-2026-00438',
    customer: 'Omer Farooq',
    amount: 'PKR 280',
    items: '1 Amrood',
    tracker: 'track_sp_88304',
    phone: '+92 345 9910421',
    council: 'UC-22 Ichhra',
    elapsed: '1 hr 20 mins ago',
  },
]

function SafePayPage() {
  const [payments, setPayments] = useState(initialPayments)
  const [notice, setNotice] = useState('')

  function resolvePayment(payment, resolution) {
    setPayments((currentPayments) => currentPayments.filter((item) => item.id !== payment.id))
    setNotice(`${payment.id} marked ${resolution} in this demo. No payment system was updated.`)
  }

  function verifyPayment(payment) {
    setNotice(`Live SafePay verification is not connected. ${payment.id} remains pending.`)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-xs text-[#587264]">Review payments pending for more than 10 minutes.</p>
        <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#fff0df] px-3 py-2 text-[10px] font-semibold text-[#974d19]">
          <Clock3 size={13} aria-hidden="true" />
          {payments.length} Pending &gt; 10 mins
        </span>
      </div>

      {notice && (
        <p className="m-0 rounded-[8px] border border-[#dce9df] bg-white px-3 py-2.5 text-xs text-[#365442]" role="status">
          {notice}
        </p>
      )}

      <section className="space-y-2.5" aria-label="Pending SafePay payments">
        {payments.map((payment) => (
          <article className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-3.5 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-4" key={payment.id}>
            <div className="flex flex-col gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-medium text-[#176b2d]">{payment.id}</span>
                  <span className="rounded-full bg-[#fff0df] px-2 py-0.5 text-[9px] font-semibold text-[#974d19]">Pending Payment</span>
                  <span className="rounded-full bg-[#f2f6f3] px-2 py-0.5 text-[9px] text-[#476253]">{payment.elapsed}</span>
                </div>
                <p className="mb-0 mt-1 text-xs font-medium text-[#123b27]">{payment.customer} • {payment.amount} ({payment.items})</p>
                <p className="mb-0 mt-1 break-words text-[10px] leading-relaxed text-[#587264]">
                  Tracker: {payment.tracker} • {payment.phone} • {payment.council}
                </p>
              </div>

              <div className="flex flex-col gap-2 min-[480px]:flex-row min-[480px]:flex-wrap">
                <button
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[8px] bg-[#176b2d] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d]"
                  type="button"
                  onClick={() => verifyPayment(payment)}
                >
                  <ShieldCheck size={13} aria-hidden="true" />
                  Verify with SafePay
                </button>
                <button
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[8px] bg-[#e7f4e9] px-3 text-[10px] font-semibold text-[#17632c] transition-colors hover:bg-[#d9eedc]"
                  type="button"
                  onClick={() => resolvePayment(payment, 'paid manually')}
                >
                  <ListChecks size={13} aria-hidden="true" />
                  Mark as Paid Manually
                </button>
                <button
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[8px] bg-[#f6f9f7] px-3 text-[10px] font-semibold text-[#aa3f39] transition-colors hover:bg-[#fff0df]"
                  type="button"
                  onClick={() => resolvePayment(payment, 'failed / cancelled')}
                >
                  <CircleX size={13} aria-hidden="true" />
                  Mark as Failed / Cancelled
                </button>
              </div>
            </div>
          </article>
        ))}
        {payments.length === 0 && (
          <div className="rounded-2xl border border-[#e8eee9] bg-white px-4 py-10 text-center shadow-[0_5px_18px_rgb(22_57_37_/_5%)]">
            <BadgeCheck className="mx-auto text-[#176b2d]" size={24} aria-hidden="true" />
            <p className="mb-0 mt-2 text-sm font-medium text-[#365442]">No pending SafePay payments.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default SafePayPage
