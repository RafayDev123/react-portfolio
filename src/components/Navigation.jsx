function Navigation({ navLinks, menuOpen, onToggle, onLinkClick }) {
  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-ink bg-white/90 backdrop-blur">
        <div className="relative mx-auto flex max-w-[1180px] items-center justify-between px-8 py-4">
          <a href="#top" className="z-60 font-serif text-[19px] font-semibold tracking-[-0.01em]">Rafay Siddiqui</a>
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="relative text-[13px] font-medium uppercase tracking-[0.03em] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-ink after:transition-all after:duration-300 hover:after:w-full">
                {link.label}
              </a>
            ))}
            <a href="https://github.com/RafayDev123" target="_blank" rel="noopener" className="flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.03em]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.95.6.1.8-.25.8-.55v-2.15c-3.2.7-3.9-1.55-3.9-1.55-.55-1.35-1.3-1.7-1.3-1.7-1.05-.7.1-.7.1-.7 1.15.1 1.75 1.2 1.75 1.2 1.05 1.75 2.7 1.25 3.35.95.1-.75.4-1.25.7-1.55-2.55-.3-5.25-1.3-5.25-5.6 0-1.25.45-2.25 1.15-3.05-.1-.3-.5-1.5.1-3.15 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.45 3.1-1.15 3.1-1.15.6 1.65.2 2.85.1 3.15.7.8 1.15 1.8 1.15 3.05 0 4.3-2.7 5.3-5.25 5.6.4.35.75 1.05.75 2.1v3.1c0 .3.2.65.8.55A11.5 11.5 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" />
              </svg>
              GitHub
            </a>
          </div>
          <button
            className="z-60 flex flex-col gap-[5px] rounded border-0 bg-transparent p-1.5 md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={onToggle}
          >
            <span className={`h-[1.5px] w-6 bg-ink transition-all ${menuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`} />
            <span className={`h-[1.5px] w-6 bg-ink transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-[1.5px] w-6 bg-ink transition-all ${menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[55] flex flex-col justify-center gap-7 bg-white px-8 py-8 transition-transform duration-300 md:hidden ${menuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="font-serif text-[22px] font-medium" onClick={onLinkClick}>
            {link.label}
          </a>
        ))}
        <a href="https://github.com/RafayDev123" target="_blank" rel="noopener" className="font-serif text-[22px] font-medium" onClick={onLinkClick}>
          GitHub ↗
        </a>
        <div className="absolute bottom-8 left-8 font-mono text-[12px] text-grey">rafaysiddiqui@gmail.com</div>
      </div>
    </>
  );
}

export default Navigation;
