import { ArrowDownToLine, Building2, CircleDollarSign, Leaf, UsersRound } from 'lucide-react'

const councilData = [
  { name: 'UC-85 Model Town', trees: '1,840', progress: 88 },
  { name: 'UC-14 Gulberg III', trees: '1,520', progress: 72 },
  { name: 'UC-51 Cavalry Ground', trees: '1,190', progress: 58 },
  { name: 'UC-22 Ichhra', trees: '940', progress: 44 },
]

const orders = [
  { id: 'TREE-2026-00451', donor: 'Ayesha Khan', council: 'UC-14 Gulberg III', trees: '1 Neem, 1 Mango', status: 'Paid' },
  { id: 'TREE-2026-00450', donor: 'Bilal Ahmed', council: 'UC-85 Model Town', trees: '3 Shisham', status: 'Planted' },
  { id: 'TREE-2026-00449', donor: 'Sana Tariq', council: 'UC-51 Cavalry Ground', trees: '2 Mango', status: 'SafePay Pending' },
]

function MetricCard({ label, value, detail, Icon, tone }) {
  return (
    <article className="min-w-0 rounded-2xl border border-[#e8eee9] bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:min-h-36 sm:p-5">
      <div className="flex items-center justify-between gap-2 text-[10px] text-[#364d40] sm:text-xs">
        <span>{label}</span>
        <span className={`grid size-7 shrink-0 place-items-center rounded-full sm:size-8 ${tone === 'orange' ? 'bg-[#fff0df] text-[#ac642c]' : 'bg-[#e8f4eb] text-[#176b2d]'}`}>
          <Icon size={16} aria-hidden="true" />
        </span>
      </div>
      <p className="my-3 text-[clamp(20px,6vw,27px)] font-bold leading-[1.18] tracking-[-0.04em] text-[#123d2a] sm:my-3 sm:text-[30px]">{value}</p>
      <p className="m-0 text-[9px] leading-snug text-[#477354] sm:text-[11px]">{detail}</p>
    </article>
  )
}

function Dashboard() {
  return (
    <>
          <section className="grid grid-cols-2 gap-2.5 sm:gap-4" aria-label="Campaign overview">
            <MetricCard label="Total Donations" value={<>PKR<br />1,842,500</>} detail="+PKR 48,200 this week" Icon={CircleDollarSign} tone="green" />
            <MetricCard label="Orders (Today / Month)" value="38 / 642" detail="4,812 total orders" Icon={Building2} tone="green" />
            <MetricCard label="Total Trees Pledged" value="12,450" detail="9,180 planted • 3,270 queued" Icon={Leaf} tone="green" />
            <MetricCard label="Registered Users" value="3,280" detail="42 UCs • 118 Volunteers" Icon={UsersRound} tone="orange" />
          </section>

          <section className="mt-3 grid grid-cols-1 gap-3 sm:mt-[18px] sm:gap-4 lg:grid-cols-[1.08fr_0.92fr]">
            <article className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
              <div className="mb-3 flex min-h-[30px] items-center justify-between gap-3">
                <h2 className="m-0 text-[15px] font-semibold tracking-[-0.025em] text-[#12602a] sm:text-[17px]">Top Union Councils</h2>
                <span className="text-[10px] text-[#435c4b] sm:text-[11px]">By trees pledged</span>
              </div>
              <div className="flex flex-col gap-3">
                {councilData.map((council) => (
                  <div className="min-w-0" key={council.name}>
                    <div className="mb-1.5 flex justify-between gap-2 text-[11px] text-[#355342] sm:text-xs">
                      <span className="truncate">{council.name}</span>
                      <span className="shrink-0 text-[#176b2d]">{council.trees} trees</span>
                    </div>
                    <div className="h-[7px] overflow-hidden rounded-full bg-[#edf3ee]" role="progressbar" aria-label={`${council.name} trees pledged`} aria-valuenow={council.progress} aria-valuemin="0" aria-valuemax="100">
                      <span className="block h-full rounded-full bg-[#176b2d]" style={{ width: `${council.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
              <div className="mb-3 flex min-h-[30px] items-center justify-between gap-3">
                <h2 className="m-0 text-[15px] font-semibold tracking-[-0.025em] text-[#12602a] sm:text-[17px]">Operations Queue</h2>
                <span className="shrink-0 rounded-full bg-[#fff0df] px-2 py-1 text-[10px] font-semibold leading-tight text-[#974d19]">Needs Review</span>
              </div>
              <div className="flex flex-col gap-2.5">
                <div className="flex min-h-16 items-center justify-between gap-2 rounded-[12px] bg-[#f5f8f6] p-2.5 sm:p-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <strong className="text-[11px] font-semibold sm:text-xs">7 Pending SafePay Orders</strong>
                    <span className="text-[10px] text-[#587264] sm:text-[11px]">Re-verify gateway callbacks</span>
                  </div>
                  <button className="shrink-0 rounded-[8px] bg-[#125623] px-2 py-2 text-[9px] font-semibold text-white sm:px-2.5 sm:text-[10px]">Verify Again</button>
                </div>
                <div className="flex min-h-16 items-center justify-between gap-2 rounded-[12px] bg-[#f5f8f6] p-2.5 sm:p-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <strong className="text-[11px] font-semibold sm:text-xs">14 Volunteer Applications</strong>
                    <span className="text-[10px] text-[#587264] sm:text-[11px]">Pending approval across 6 UCs</span>
                  </div>
                  <button className="shrink-0 rounded-[8px] bg-[#eaf4ec] px-2.5 py-2 text-[10px] font-semibold text-[#176b2d]">Review</button>
                </div>
              </div>
            </article>
          </section>

          <section className="mt-3 min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:mt-[18px] sm:p-5">
            <div className="mb-2.5 flex min-h-[30px] items-center justify-between gap-3">
              <h2 className="m-0 text-[15px] font-semibold tracking-[-0.025em] text-[#12602a] sm:text-[17px]">Recent Orders &amp; Planting Status</h2>
              <button className="inline-flex min-h-[30px] shrink-0 items-center gap-1.5 rounded-[8px] bg-[#eaf4ec] px-2.5 text-[10px] font-semibold text-[#176b2d]" type="button"><ArrowDownToLine size={14} aria-hidden="true" /> Export CSV</button>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[690px] border-collapse text-left">
                <thead className="text-[10px] font-semibold text-[#476253]">
                  <tr>
                    <th>Order ID</th>
                    <th>Donor</th>
                    <th>Union Council</th>
                    <th>Trees</th>
                    <th>Status</th>
                    <th>Quick Action</th>
                  </tr>
                </thead>
                <tbody className="text-[11px] text-[#324c3c]">
                  {orders.map((order) => (
                    <tr className="border-t border-[#e8eee9]" key={order.id}>
                      <td className="py-3 px-2 font-medium text-[#176b2d]">{order.id}</td>
                      <td>{order.donor}</td>
                      <td>{order.council}</td>
                      <td>{order.trees}</td>
                      <td className="py-3 px-2"><span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${order.status === 'SafePay Pending' ? 'bg-[#fff0df] text-[#974d19]' : 'bg-[#e7f4e9] text-[#17632c]'}`}>{order.status}</span></td>
                      <td className="py-3 px-2 text-right font-medium text-[#176b2d]">{order.status === 'Planted' ? 'Resend Email' : order.status === 'Paid' ? 'Upload Proof' : 'Verify Again'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
    </>
  )
}

export default Dashboard
