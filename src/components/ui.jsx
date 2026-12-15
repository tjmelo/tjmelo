import { ArrowUpRight } from 'lucide-react'

export function SectionLabel({ children }) {
  return <div className="flex items-center gap-2.5 font-mono text-[10px] leading-[14px] tracking-[.08em] text-amber"><span className="h-0.5 w-[22px] bg-amber" />{children}</div>
}

export function Button({ children, href, variant = 'primary' }) {
  const styles = variant === 'secondary'
    ? 'border border-white/25 text-white hover:border-amber'
    : 'bg-amber text-ink hover:bg-[#ffb31c]'
  return <a className={`inline-flex h-[54px] min-w-[200px] items-center justify-center gap-3 rounded-full px-6 text-sm font-semibold transition hover:-translate-y-0.5 ${styles}`} href={href}>{children}<ArrowUpRight size={17} /></a>
}

export function Brand() {
  return <a className="flex shrink-0 items-center gap-3.5" href="#home" aria-label="Thiago Melo — home"><img className="size-[42px] rounded-xl" src={`${import.meta.env.BASE_URL}images/brand.svg`} alt="" /><span className="flex flex-col gap-0.5"><b className="text-[15px]">Thiago Melo</b><small className="font-mono text-[10px] tracking-[.08em] text-white/55">FULL-STACK ENGINEER</small></span></a>
}
