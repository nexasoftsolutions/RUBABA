// Moved unchanged from the admin repo's src/App.jsx (it was defined there but not used yet).
function SectionPlaceholder({ title }) {
  return (
    <section className="rounded-2xl border border-[#e8eee9] bg-white p-6 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-8">
      <h2 className="m-0 text-xl font-semibold text-[#12602a]">{title}</h2>
      <p className="mb-0 mt-2 text-sm text-[#587264]">This section is ready for its dashboard content.</p>
    </section>
  )
}

export default SectionPlaceholder
