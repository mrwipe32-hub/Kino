import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Download, Plus, Search, ShoppingBag, Sparkles, X } from "lucide-react";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  imageUrl: string;
  gumroadUrl: string;
};

const STORAGE_KEY = "atelier-digital-store-products";
const categories = ["All", "Templates", "Guides", "Design", "Tools", "Other"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forma — Digital goods for your next big idea" },
      { name: "description", content: "Thoughtful digital products to help you make your next big thing." },
      { property: "og:title", content: "Forma — Digital goods for your next big idea" },
      { property: "og:description", content: "Thoughtful digital products to help you make your next big thing." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Storefront,
});

function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [adminOpen, setAdminOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "Templates", imageUrl: "", gumroadUrl: "" });

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setProducts(JSON.parse(stored) as Product[]);
    } catch {
      setProducts([]);
    }
  }, []);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [products, activeCategory, search]);

  function persist(next: Product[]) {
    setProducts(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function openNewProduct() {
    setEditingId(null);
    setForm({ name: "", description: "", price: "", category: "Templates", imageUrl: "", gumroadUrl: "" });
    setSaved(false);
    setAdminOpen(true);
  }

  function editProduct(product: Product) {
    setEditingId(product.id);
    setForm({ name: product.name, description: product.description, price: product.price, category: product.category, imageUrl: product.imageUrl, gumroadUrl: product.gumroadUrl });
    setSaved(false);
    setAdminOpen(true);
  }

  function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item: Product = { ...form, id: editingId ?? crypto.randomUUID() };
    const next = editingId ? products.map((product) => product.id === editingId ? item : product) : [item, ...products];
    persist(next);
    setSaved(true);
    window.setTimeout(() => setAdminOpen(false), 500);
  }

  function deleteProduct(id: string) {
    if (window.confirm("Remove this product from your storefront?")) persist(products.filter((product) => product.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#20231f]">
      <header className="border-b border-[#e9e7e1] bg-[#faf9f6]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Forma home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#243d31] text-white"><Sparkles size={18} /></span>
            <span className="text-xl font-semibold tracking-tight">forma<span className="text-[#8b9b75]">.</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-[#62675f] sm:flex" aria-label="Main navigation">
            <a href="#shop" className="transition hover:text-[#243d31]">Shop</a>
            <a href="#about" className="transition hover:text-[#243d31]">About</a>
          </nav>
          <button onClick={openNewProduct} className="inline-flex items-center gap-2 rounded-full bg-[#243d31] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#345343] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243d31]">
            <Plus size={16} /> <span className="hidden sm:inline">Add product</span><span className="sm:hidden">Add</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5e6db] bg-white/70 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[.13em] text-[#63735a]"><span className="h-1.5 w-1.5 rounded-full bg-[#8b9b75]" /> Good ideas, made useful</div>
            <h1 className="text-5xl font-medium leading-[1.06] tracking-[-.055em] sm:text-6xl lg:text-7xl">Make room for<br /><span className="font-serif italic text-[#80916d]">what’s next.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#6b7068] sm:text-lg">A considered collection of digital tools, templates, and inspiration to help you do your best work.</p>
            <a href="#shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#243d31] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#345343]">Explore the collection <ArrowUpRight size={17} /></a>
            <div className="mt-10 flex items-center gap-3 text-sm text-[#757a72]"><span className="flex -space-x-2"><i className="h-7 w-7 rounded-full border-2 border-[#faf9f6] bg-[#d6b69b]" /><i className="h-7 w-7 rounded-full border-2 border-[#faf9f6] bg-[#aab69d]" /><i className="h-7 w-7 rounded-full border-2 border-[#faf9f6] bg-[#d7d1b9]" /></span>Independent tools for curious people</div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-3 -top-4 h-28 w-28 rounded-full bg-[#e7e9dc] blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-[#e8e8dc] p-5 sm:p-8">
              <div className="flex aspect-[1.18] flex-col justify-between overflow-hidden rounded-[1.4rem] bg-[#a7b39a] p-7 text-[#263a2d] sm:p-10">
                <div className="flex items-start justify-between"><span className="text-xs font-semibold uppercase tracking-[.18em]">The creative practice</span><span className="rounded-full border border-[#52664f]/30 px-3 py-1 text-[10px] uppercase tracking-widest">Vol. 01</span></div>
                <div><p className="font-serif text-5xl italic leading-none sm:text-6xl">Ideas into<br />something.</p><div className="mt-6 h-px w-full bg-[#52664f]/35" /><div className="mt-3 flex justify-between text-[10px] uppercase tracking-[.16em]"><span>A toolkit for your next chapter</span><span>2025</span></div></div>
              </div>
              <div className="absolute bottom-8 right-1 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur sm:-right-3 sm:bottom-12"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf0e8] text-[#536b4f]"><Download size={18} /></span><span><b className="block text-xs">Instant access</b><small className="text-[#777c73]">Download and get started</small></span></div></div>
            </div>
          </div>
        </section>

        <section id="shop" className="border-t border-[#e9e7e1] bg-white/65">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#82916f]">The collection</p><h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Little things. Big momentum.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#70756d]">Digital goods for making, thinking, and getting unstuck.</p></div>
              <label className="relative block w-full sm:max-w-xs"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858a80]" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find something..." className="w-full rounded-full border border-[#e5e5dd] bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#849273]" aria-label="Search products" /></label>
            </div>
            <div className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter by category">
              {categories.map((category) => <button key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${activeCategory === category ? "bg-[#243d31] text-white" : "border border-[#e5e5dd] bg-white text-[#666c63] hover:border-[#9ca790]"}`}>{category}</button>)}
            </div>

            {visibleProducts.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => <article key={product.id} className="group overflow-hidden rounded-2xl border border-[#e9e8e2] bg-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#33452f]/[.07]">
                <div className="relative aspect-[1.28] overflow-hidden bg-[#e8e8dc]">
                  {product.imageUrl ? <img src={product.imageUrl} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#dce2d2] via-[#e9e7db] to-[#d8cbb8]"><span className="font-serif text-4xl italic text-[#485947]">{product.name.slice(0, 1)}</span></div>}
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#59664f] backdrop-blur">{product.category}</span>
                  <button onClick={() => editProduct(product)} className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#425443] opacity-0 shadow transition group-hover:opacity-100 focus:opacity-100">Edit</button>
                </div>
                <div className="p-5"><div className="flex items-start justify-between gap-3"><h3 className="font-medium leading-6">{product.name}</h3><span className="shrink-0 text-sm font-semibold">{product.price}</span></div><p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#747970]">{product.description}</p><div className="mt-5 flex items-center justify-between border-t border-[#efeee9] pt-4"><a href={product.gumroadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#243d31] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#345343]">Get it on Gumroad <ArrowUpRight size={14} /></a><button onClick={() => deleteProduct(product.id)} className="text-xs text-[#9a6e64] hover:underline">Remove</button></div></div>
              </article>)}
            </div> : <div className="mt-8 rounded-3xl border border-dashed border-[#d8dbd0] bg-[#fafaf7] px-6 py-16 text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9ede4] text-[#617653]"><ShoppingBag size={23} /></span><h3 className="mt-5 text-lg font-medium">{products.length ? "No products match that search" : "Your collection starts here"}</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#747970]">{products.length ? "Try a different search or category." : "Add your first digital product. Add its Gumroad link so customers can purchase securely there."}</p>{!products.length && <button onClick={openNewProduct} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#243d31] px-5 py-3 text-sm font-medium text-white hover:bg-[#345343]"><Plus size={16} /> Add your first product</button>}</div>}
          </div>
        </section>

        <section id="about" className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center sm:px-8 sm:py-16"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#82916f]">Made for the makers</p><h2 className="mt-3 text-2xl font-medium tracking-tight">Useful by design. Yours to keep.</h2></div><p className="max-w-lg text-sm leading-6 text-[#70756d]">Every product is thoughtfully made to help you spend less time starting from scratch and more time doing the work you care about.</p></section>
      </main>

      <footer className="border-t border-[#e9e7e1]"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-[#858980] sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© {new Date().getFullYear()} forma. Made for what’s next.</span><span>Secure checkout and digital delivery powered by Gumroad.</span></div></footer>

      {adminOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231d]/55 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAdminOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="product-dialog-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#faf9f6] p-6 shadow-2xl sm:p-8">
          <div className="flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.17em] text-[#82916f]">Store editor</p><h2 id="product-dialog-title" className="mt-2 text-2xl font-medium">{editingId ? "Edit product" : "Add a product"}</h2></div><button onClick={() => setAdminOpen(false)} aria-label="Close product form" className="rounded-full p-2 text-[#73796f] hover:bg-[#eeede7]"><X size={20} /></button></div>
          <form onSubmit={saveProduct} className="mt-6 space-y-4">
            <Field label="Product name" required value={form.name} onChange={(value) => setForm({ ...form, name: value })} placeholder="e.g. The creator's planner" />
            <label className="block"><span className="mb-1.5 block text-sm font-medium">Description</span><textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} rows={3} maxLength={300} placeholder="What will customers get?" className="w-full resize-y rounded-xl border border-[#e1e1d8] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#849273]" /></label>
            <div className="grid grid-cols-2 gap-3"><Field label="Price" required value={form.price} onChange={(value) => setForm({ ...form, price: value })} placeholder="$19" /><label className="block"><span className="mb-1.5 block text-sm font-medium">Category</span><select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="w-full rounded-xl border border-[#e1e1d8] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#849273]">{categories.filter((category) => category !== "All").map((category) => <option key={category}>{category}</option>)}</select></label></div>
            <Field label="Gumroad product URL" required type="url" value={form.gumroadUrl} onChange={(value) => setForm({ ...form, gumroadUrl: value })} placeholder="https://yourname.gumroad.com/l/..." />
            <Field label="Cover image URL (optional)" type="url" value={form.imageUrl} onChange={(value) => setForm({ ...form, imageUrl: value })} placeholder="https://..." />
            <p className="text-xs leading-5 text-[#777c73]">Customers will check out on Gumroad. Add the direct URL for this product.</p>
            <button type="submit" className="w-full rounded-full bg-[#243d31] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#345343]">{saved ? "Saved!" : editingId ? "Save changes" : "Add product"}</button>
          </form>
        </section>
      </div>}
      <p className="sr-only">Product management currently saves products in this browser only.</p>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, required = false, type = "text" }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; required?: boolean; type?: string }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium">{label}</span><input type={type} required={required} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-[#e1e1d8] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#849273]" /></label>;
}
