"use client";

import { useState } from "react";
import Image from "next/image";

const LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#digital", label: "Soluções digitais" },
  { href: "#por-que", label: "Por que a HelpTech" },
  { href: "#area", label: "Área de atendimento" },
  { href: "#horarios", label: "Horários" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#topo" aria-label="HelpTech — voltar ao topo">
          <Image
            src="/logo.png"
            alt="HelpTech — assistência técnica e soluções digitais"
            width={835}
            height={370}
            priority
          />
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕ Fechar" : "☰ Menu"}
        </button>

        <nav
          id="menu-principal"
          className={`nav${open ? " is-open" : ""}`}
          aria-label="Navegação principal"
        >
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="btn btn--wa header-cta"
          href="https://wa.me/558186669219?text=Ol%C3%A1!%20Quero%20solicitar%20um%20diagn%C3%B3stico%20da%20HelpTech."
          target="_blank"
          rel="noopener noreferrer"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </header>
  );
}
