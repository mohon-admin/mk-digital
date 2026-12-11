import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Cctv, MessageCircle, Menu, X, Wrench, BadgeCheck, Headset, ThumbsUp, MapPin } from "lucide-react";
import { text, type Lang } from "./content";
import Products from "./Products";
import "./index.css";

const phone = (import.meta.env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "en" ? "en" : "bn"; } catch { return "bn"; }
  });
  const [open, setOpen] = useState(false);
  const t = text[lang];
  const [route, setRoute] = useState(location.hash);
  useEffect(() => {
    const change = () => setRoute(location.hash);
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, []);
  const shop = route === "#products" || route.startsWith("#product/");
  useEffect(() => {
    if (shop) window.scrollTo(0, 0);
    else if (route) document.getElementById(route.slice(1))?.scrollIntoView();
  }, [route, shop]);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);

  const wa = (topic: string) => {
    if (!/^8801\d{9}$/.test(phone)) return alert(t.setup);
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(t.hello + topic)}`, "_blank", "noopener");
  };
  const links = ["#home", "#services", "#contact"].map((href, i) => (
    <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 hover:text-accent">{t.nav[i]}</a>
  ));
  links.splice(1, 0, <a key="products" href="#products" onClick={() => setOpen(false)} className="py-2 hover:text-accent">{lang === "bn" ? "পণ্য" : "Products"}</a>);
  const icons = [Wrench, BadgeCheck, Headset, ThumbsUp];
  const btn = "rounded-lg px-5 py-3 font-semibold transition";

  return (
    <>
      <header className="sticky top-0 z-10 bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <a href="#home" className="flex items-center gap-2 text-lg font-extrabold">
            <Cctv className="text-accent" /> MK DIGITAL
          </a>
          <nav className="ml-auto hidden gap-6 md:flex">{links}</nav>
          <button onClick={() => setLang(lang === "bn" ? "en" : "bn")} className="ml-auto rounded border border-white/30 px-3 py-1 md:ml-4">
            {lang === "bn" ? "English" : "বাংলা"}
          </button>
          <button onClick={() => wa(t.getService)} className="hidden rounded-lg bg-accent px-4 py-2 font-semibold md:block">{t.getService}</button>
          <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && <nav className="flex flex-col border-t border-white/10 px-4 py-2 md:hidden">{links}</nav>}
      </header>

      <main>
        {shop ? <Products key={route} lang={lang} id={route.split("/")[1]} wa={wa} /> : <>
        {/* public/hero.jpg রাখলে ব্যাকগ্রাউন্ডে দেখাবে */}
        <section id="home" className="bg-navy bg-cover bg-center px-4 py-12 text-white"
          style={{ backgroundImage: "linear-gradient(#071426cc,#102A43dd),url(/hero.jpg)" }}>
          <div className="relative mx-auto max-w-5xl px-5 py-12 md:px-12 md:py-20">
            {["top-0 left-0 border-t-4 border-l-4", "top-0 right-0 border-t-4 border-r-4", "bottom-0 left-0 border-b-4 border-l-4", "bottom-0 right-0 border-b-4 border-r-4"].map(c => (
              <span key={c} aria-hidden className={`absolute h-10 w-10 border-accent ${c}`} />
            ))}
            <h1 className="max-w-3xl text-3xl font-bold leading-snug md:text-5xl md:leading-snug">{t.title}</h1>
            <p className="mt-4 max-w-xl text-white/80">{t.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => { location.hash = "products"; }} className={`${btn} bg-accent hover:brightness-110`}>{t.shop}</button>
              <button onClick={() => wa(t.book)} className={`${btn} border border-white/50 hover:bg-white/10`}>{t.book}</button>
            </div>
          </div>
        </section>

        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {t.trust.map((label, i) => { const Icon = icons[i]; return (
            <li key={label} className="font-semibold"><Icon className="mb-2 text-accent" />{label}</li>
          ); })}
        </ul>

        <section id="services" className="bg-soft px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 text-2xl font-bold">{t.servicesTitle}</h2>
            <ul className="grid gap-x-10 md:grid-cols-2">
              {t.services.map(s => (
                <li key={s} className="flex items-center justify-between gap-3 border-b border-ink/10 py-3">
                  <span>{s}</span>
                  <button onClick={() => wa(s)} className="shrink-0 font-semibold text-accent hover:underline">{t.ask}</button>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </>}
      </main>

      <footer id="contact" className="bg-navy px-4 py-10 pb-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-bold">{t.contact}</h2>
          <p className="mt-2 flex items-center gap-2"><MapPin size={18} />{t.address}</p>
        </div>
      </footer>
      <button onClick={() => wa("MK DIGITAL")} aria-label={t.whatsapp} className="fixed bottom-4 right-4 rounded-full bg-green-600 p-4 text-white shadow-lg">
        <MessageCircle />
      </button>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
