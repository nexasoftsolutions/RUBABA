import { ArrowDownToLine, Menu } from 'lucide-react'

function Header({ title, description, onMenuClick, onExport, exportLabel = 'Export Monthly Report', showAction = true }) {
  return (
    <header className="sticky top-0 z-10 flex min-h-[74px] flex-wrap items-center gap-2.5 border-b border-[#e8eee9] bg-white/95 px-3 py-3 backdrop-blur sm:gap-3 sm:px-[18px] md:min-h-[82px] md:gap-4 md:px-7">
      <button className="grid size-[38px] shrink-0 place-items-center rounded-[8px] border-0 bg-[#edf5ef] text-[#176b2d] md:hidden" type="button" onClick={onMenuClick} aria-label="Open navigation">
        <Menu size={21} aria-hidden="true" />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="m-0 mb-1 text-base font-bold tracking-[-0.035em] text-[#12602a] sm:text-lg md:text-xl">{title}</h1>
        <p className="m-0 max-w-[460px] text-[10px] leading-snug text-[#587264] sm:text-[11px] md:max-w-none md:text-xs">{description}</p>
      </div>
      {showAction && (
        <button className="ml-[48px] inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[#eaf4ec] px-3 text-[10px] font-semibold text-[#176b2d] sm:ml-auto md:min-h-[38px] md:text-[11px]" type="button" onClick={onExport}>
          <ArrowDownToLine size={15} aria-hidden="true" />
          {exportLabel}
        </button>
      )}
    </header>
  )
}

export default Header
