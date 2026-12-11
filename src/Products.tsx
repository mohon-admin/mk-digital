import { useState } from "react";
import { products, categories, type Product } from "./products";
import type { Lang } from "./content";

const words = {
  bn: { title: "CCTV পণ্য", search: "পণ্য, ব্র্যান্ড বা মডেল খুঁজুন", all: "সব ক্যাটাগরি", empty: "কোনো পণ্য পাওয়া যায়নি।", ask: "WhatsApp-এ জিজ্ঞাসা করুন", view: "বিস্তারিত", buy: "অর্ডার করুন", in: "স্টকে আছে", out: "স্টকে নেই", back: "সব পণ্য", specs: "স্পেসিফিকেশন", warranty: "ওয়ারেন্টি", related: "একই ধরনের পণ্য" },
  en: { title: "CCTV products", search: "Search product, brand or model", all: "All categories", empty: "No products found.", ask: "Ask on WhatsApp", view: "View details", buy: "Order now", in: "In stock", out: "Out of stock", back: "All products", specs: "Specifications", warranty: "Warranty", related: "Related products" },
};
type Props = { lang: Lang; id?: string; wa: (topic: string) => void };
const final = (p: Product) => p.discountPrice || p.price;
const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

export default function Products({ lang, id, wa }: Props) {
  const w = words[lang];
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [img, setImg] = useState("");
  const btn = "rounded-lg bg-accent px-4 py-2 font-semibold text-white disabled:opacity-40";
  const order = (p: Product) => wa(`${p.name} (${p.brand} ${p.model}) - ${taka(final(p))}`);
  const price = (p: Product) => (
    <p className="text-lg font-bold">{taka(final(p))}
      {final(p) < p.price && <del className="ml-2 text-sm font-normal text-ink/50">{taka(p.price)}</del>}
    </p>
  );
  const card = (p: Product) => (
    <li key={p.id} className="flex flex-col gap-1 rounded-xl border border-ink/10 bg-white p-3">
      {p.images[0] && <img src={p.images[0]} alt={p.name} loading="lazy" className="aspect-square w-full object-contain" />}
      <h3 className="font-bold">{p.name}</h3>
      <p className="text-sm">{p.brand} · {p.model}</p>
      {price(p)}
      <p className="text-sm">{p.inStock ? w.in : w.out}</p>
      <p className="mb-2 text-sm text-ink/70">{p.short}</p>
      <a href={`#product/${p.id}`} className="mt-auto py-1 font-semibold text-accent">{w.view}</a>
      <button disabled={!p.inStock} onClick={() => order(p)} className={btn}>{w.buy}</button>
    </li>
  );
  const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-4";
  const item = products.find(p => p.id === id);

  if (item) {
    const related = products.filter(p => p.category === item.category && p.id !== item.id).slice(0, 4);
    const main = item.images.includes(img) ? img : item.images[0];
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <a href="#products" className="text-accent">← {w.back}</a>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div>
            {main && <img src={main} alt={item.name} className="aspect-square w-full object-contain" />}
            <div className="mt-2 flex gap-2 overflow-x-auto">
              {item.images.map(src => <button key={src} onClick={() => setImg(src)}><img src={src} alt="" className="h-16 w-16 rounded border object-cover" /></button>)}
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-2xl font-bold">{item.name}</h1>
            <p>{item.brand} · {item.model}</p>
            {price(item)}
            <p>{item.inStock ? w.in : w.out}</p>
            <p>{item.description}</p>
            <button disabled={!item.inStock} onClick={() => order(item)} className={btn}>{w.buy}</button>
            <h2 className="pt-4 font-bold">{w.specs}</h2>
            {Object.entries(item.specs).map(([k, v]) => <p key={k} className="flex justify-between border-b border-ink/10 py-1"><span>{k}</span><span>{v}</span></p>)}
            <h2 className="pt-4 font-bold">{w.warranty}</h2>
            <p>{item.warranty}</p>
          </div>
        </div>
        {related.length > 0 && <><h2 className="mb-4 mt-10 text-xl font-bold">{w.related}</h2><ul className={grid}>{related.map(card)}</ul></>}
      </section>
    );
  }

  const list = products.filter(p => (!cat || p.category === cat) && `${p.name} ${p.brand} ${p.model}`.toLowerCase().includes(q.toLowerCase()));
  const field = "rounded-lg border border-ink/20 bg-white px-3 py-2";
  return (
    <section className="mx-auto min-h-[60vh] max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">{w.title}</h1>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={w.search} aria-label={w.search} className={`${field} flex-1`} />
        <select value={cat} onChange={e => setCat(e.target.value)} aria-label={w.all} className={field}>
          <option value="">{w.all}</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      {list.length ? <ul className={grid}>{list.map(card)}</ul> : (
        <div className="rounded-xl bg-soft p-8 text-center">
          <p className="mb-3">{w.empty}</p>
          <button onClick={() => wa(cat || q || w.title)} className={btn}>{w.ask}</button>
        </div>
      )}
    </section>
  );
}
