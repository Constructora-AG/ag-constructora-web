import { waLink } from "@/lib/site";

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 .4C5.6.4.4 5.6.4 12c0 2 .5 4 1.5 5.8L.3 23.7l6-1.6c1.7.9 3.7 1.4 5.7 1.4 6.4 0 11.6-5.2 11.6-11.6S18.4.4 12 .4z" />
  </svg>
);

export default function WhatsAppFlotante() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Escribir por WhatsApp a la sala de ventas"
      style={{
        position: "fixed", right: 18, bottom: 18, zIndex: 40,
        width: 56, height: 56, display: "grid", placeItems: "center",
        background: "var(--verde)", color: "var(--grafito)",
        border: "1.5px solid var(--grafito)", boxShadow: "4px 4px 0 var(--grafito)",
      }}
    >
      <span style={{ width: 26, height: 26, display: "block" }}>
        <WaIcon />
      </span>
    </a>
  );
}
