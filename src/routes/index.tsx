import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
const bannerUrl = "/banner-cherida.jpg";
const logoUrl = "/logo-cb.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dra. Cherida Bautista — Cirujana Dermatóloga" },
      {
        name: "description",
        content:
          "Dra. Cherida Bautista — Cirujana Dermatóloga & Rejuvenecimiento Facial Quirúrgico. Ciencia médica avanzada con sensibilidad artística.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Italiana&family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

const NAV = ["Inicio", "Sobre mí", "Servicios", "Galería", "Testimonios", "Contacto"];

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <section
        className="relative w-full min-h-screen overflow-hidden"
        style={{
          backgroundImage: `url(${bannerUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "left center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Gradient overlay: transparent on left (doctor), dark on right (text) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(30,22,18,0) 0%, rgba(30,22,18,0) 30%, rgba(30,22,18,0.38) 52%, rgba(30,22,18,0.68) 100%)",
          }}
        />
        {/* Subtle top & bottom vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(30,22,18,0.18) 0%, transparent 18%, transparent 75%, rgba(30,22,18,0.22) 100%)",
          }}
        />

        {/* Top navigation */}
        <header className="relative z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
            {/* Logo — bigger */}
            <a href="#" className="flex items-center gap-3" aria-label="Cherida Bautista">
              <img
                src={logoUrl}
                alt="Cherida Bautista"
                className="h-28 w-auto md:h-36 lg:h-44"
                style={{ filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.45))" }}
              />
            </a>

            <nav className="hidden items-center gap-1 rounded-full px-2 py-1.5 backdrop-blur-md lg:flex"
              style={{ background: "rgba(44,54,56,0.4)" }}
            >
              {NAV.map((item, i) => (
                <a
                  key={item}
                  href="#"
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                    i === 0 ? "" : "hover:text-[var(--gold)]"
                  }`}
                  style={
                    i === 0
                      ? { background: "var(--gold)", color: "var(--primary)" }
                      : { color: "#ddd7c9" }
                  }
                >
                  {item}
                </a>
              ))}
            </nav>

            <a
              href="#"
              className="hidden items-center gap-2 rounded-full border-2 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors md:inline-flex"
              style={{
                borderColor: "var(--gold)",
                color: "var(--gold)",
                background: "rgba(44,54,56,0.35)",
              }}
            >
              <Phone className="h-3.5 w-3.5" />
              Agendar cita
            </a>
          </div>
        </header>

        {/* Hero content — right side, vertically centered */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl items-center px-6 pb-16 lg:px-10">
          <div className="ml-auto w-full max-w-xl text-center lg:max-w-lg xl:max-w-2xl">
            <h1
              style={{
                fontFamily: "var(--font-serif-display)",
                lineHeight: 1.02,
                color: "#ddd7c9",
                textShadow: "0 2px 24px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)",
              }}
            >
              <span className="block text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-[5.25rem] xl:text-[5.75rem] whitespace-nowrap">
                Dra. Cherida Bautista
              </span>
            </h1>

            <div
              className="mx-auto mt-6 h-px w-24"
              style={{ background: "var(--gold)" }}
            />

            <p
              className="mt-5 text-lg italic md:text-2xl"
              style={{
                fontFamily: "var(--font-serif-display)",
                color: "#ddd7c9",
                textShadow: "0 1px 12px rgba(0,0,0,0.55)",
              }}
            >
              Cirujana Dermatóloga &amp; Rejuvenecimiento Facial Quirúrgico
            </p>

            <p
              className="mx-auto mt-5 max-w-lg text-sm leading-relaxed md:text-base"
              style={{
                color: "#ddd7c9",
                textShadow: "0 1px 10px rgba(0,0,0,0.6)",
              }}
            >
              Ciencia médica avanzada con sensibilidad artística, donde tu rostro no se transforma,
              se encuentra con tu mejor versión.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full px-10 py-4 text-xs uppercase tracking-[0.3em] transition-transform hover:scale-[1.02]"
                style={{
                  background: "var(--gold)",
                  color: "var(--primary)",
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.6)",
                }}
              >
                Agendar cita
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
