import { useEffect, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 h-0">
      <div
        className={`relative mx-auto flex items-center justify-between text-[#f7f5eb] transition-[width,max-width,height,background-color,border-radius,box-shadow,transform,padding] duration-500 ease-out motion-reduce:transition-none ${scrolled ? "h-16 w-[calc(100%-24px)] max-w-215 translate-y-2 rounded-2xl bg-[#173d32]/95 px-5 shadow-[0_8px_32px_#10382d24] backdrop-blur-md min-[701px]:h-18 min-[701px]:w-[calc(100%-48px)] min-[701px]:rounded-full min-[701px]:px-7" : "h-18.5 w-full max-w-full bg-transparent px-[6%] min-[701px]:h-22"}`}
      >
        <a
          href="#inicio"
          className="inline-flex flex-col items-center leading-none text-inherit [&_span]:font-display [&_span]:text-[17px] [&_span]:italic [&_strong]:font-display [&_strong]:text-[17px] [&_strong]:font-normal [&_strong]:tracking-[.16em] min-[701px]:[&_strong]:text-[20px]"
          aria-label="Trio Intermezzo, início"
        >
          <span>Trio</span>
          <strong>INTERMEZZO</strong>
        </a>
        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute top-[calc(100%+8px)] right-0 left-0 z-10 flex-col gap-0 rounded-2xl bg-[#f8f7f0] px-5 pt-2 pb-5 text-[13px] font-semibold text-[#163d30] shadow-[0_20px_30px_#10382d20] min-[701px]:static min-[701px]:flex min-[701px]:flex-row min-[701px]:items-center min-[701px]:gap-5 min-[701px]:rounded-none min-[701px]:bg-transparent min-[701px]:p-0 min-[701px]:text-inherit min-[701px]:shadow-none min-[901px]:gap-7 [&>a:not(:last-child)]:border-b [&>a:not(:last-child)]:border-[#dce2d9] [&>a:not(:last-child)]:py-4 min-[701px]:[&>a:not(:last-child)]:border-0 min-[701px]:[&>a:not(:last-child)]:py-3`}
          id="main-navigation"
          aria-label="Navegação principal"
        >
          <a href="#trio" onClick={() => setMenuOpen(false)}>
            O trio
          </a>
          <a href="#eventos" onClick={() => setMenuOpen(false)}>
            Ocasiões
          </a>
          <a href="#repertorio" onClick={() => setMenuOpen(false)}>
            Repertório
          </a>
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-between gap-6 border border-current px-4.5 py-3.5 transition-colors hover:bg-[#163d30] hover:text-white min-[701px]:mt-0 min-[701px]:hover:bg-white min-[701px]:hover:text-[#163d30]"
          >
            Vamos conversar <ArrowUpRight size={16} />
          </a>
        </nav>
        <button
          className="border-0 bg-transparent p-2.5 text-inherit min-[701px]:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <List size={25} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
