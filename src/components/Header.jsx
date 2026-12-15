import { Menu, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { Brand, Button } from './ui'

const links = [['Work', '#work'], ['About', '#about'], ['Stack', '#stack'], ['Contact', '#contact']]
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="sticky top-0 z-40 flex h-[92px] items-center justify-between gap-7 border-b border-white/10 bg-[#333]/95 px-[max(40px,calc((100vw-1280px)/2))] backdrop-blur-md max-md:h-[74px] max-md:px-[6%]">
    <Brand />
    <nav className="flex gap-[34px] text-sm text-white/70 max-md:hidden">{links.map(([label, href]) => <a className="transition hover:text-amber" href={href} key={label}>{label}</a>)}</nav>
    <div className="flex items-center gap-4"><span className="flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2.5 font-mono text-[10px] tracking-[.08em] text-acid max-[1050px]:hidden"><i className="size-[7px] rounded-full bg-acid shadow-[0_0_12px_#f2e205]"/>AVAILABLE FOR WORK</span><div className="max-[500px]:hidden"><Button href="#contact">Let’s talk</Button></div><a className="hidden size-11 items-center justify-center rounded-full bg-amber text-ink max-[500px]:inline-flex" href="#contact" aria-label="Let’s talk"><MessageCircle size={18} /></a><button className="hidden border-0 bg-transparent text-white max-md:block" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X /> : <Menu />}</button></div>
    {menuOpen && <nav className="absolute left-0 right-0 top-[74px] z-50 hidden flex-col gap-0 border-b border-white/10 bg-ink px-[6%] py-3 text-sm text-white/75 max-md:flex">{links.map(([label, href]) => <a className="border-b border-white/10 py-3 last:border-0" href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}
  </header>
}
