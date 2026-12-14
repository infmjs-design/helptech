"use client";

import { useEffect, useState } from "react";

/**
 * Indica se a HelpTech está aberta agora, no fuso de Jaboatão dos Guararapes.
 * Horários: segunda a sexta, 9h–18h; sábado, 9h–12h; domingo, fechado.
 * Renderiza só depois da montagem para não divergir do HTML do servidor.
 */
export default function OpenNow() {
  const [label, setLabel] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const parts = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Recife",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());

    const get = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((p) => p.type === type)?.value ?? "";
    const weekday = get("weekday").toLowerCase(); // seg., ter., qua. ...
    const hour = Number(get("hour"));
    const minute = Number(get("minute"));
    const now = hour * 60 + minute;

    let open = false;
    let text = "";
    if (weekday.startsWith("dom")) {
      text = "Fechado hoje (domingo) — voltamos segunda, às 9h";
    } else if (weekday.startsWith("sáb")) {
      open = now >= 9 * 60 && now < 12 * 60;
      text = open
        ? "Aberto agora — hoje até as 12h"
        : "Fechado agora — sábado, das 9h às 12h";
    } else {
      open = now >= 9 * 60 && now < 18 * 60;
      text = open
        ? "Aberto agora — hoje até as 18h"
        : "Fechado agora — segunda a sexta, das 9h às 18h";
    }
    setIsOpen(open);
    setLabel(text);
  }, []);

  if (!label) return null;

  return (
    <p className={`open-now${isOpen ? "" : " is-closed"}`} role="status">
      <span className="dot" aria-hidden="true" />
      {label}
    </p>
  );
}
