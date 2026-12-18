import { useMemo, useState } from "react";
import { Search, Bookmark, BookOpen, Sun, Moon, Menu, X, Copy, Check, ChevronRight, ArrowLeft, Sparkles, Library, Heart, Info } from "lucide-react";
import { categories, mantras, type Mantra } from "./data/mantras";

type View = "home" | "library" | "saved" | "about";
const savedKey = "mantralokam-saved";
const readKey = "mantralokam-recent";

function readStored(key: string): string[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Mantra | null>(null);
  const [activeCategory, setActiveCategory] = useState("എല്ലാം");
  const [saved, setSaved] = useState<string[]>(readStored(savedKey));
  const [recent, setRecent] = useState<string[]>(readStored(readKey));
  const [meaningOpen, setMeaningOpen] = useState(true);
  const [light, setLight] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => mantras.filter(m => {
    const q = query.trim().toLocaleLowerCase();
    const matchQuery = !q || [m.title,m.deity,m.category,m.intro,...m.text].join(" ").toLocaleLowerCase().includes(q);
    const matchCat = activeCategory === "എല്ലാം" || m.deity === activeCategory || m.category === activeCategory;
    const matchSaved = view !== "saved" || saved.includes(m.id);
    return matchQuery && matchCat && matchSaved;
  }), [query, activeCategory, view, saved]);

  const openMantra = (m: Mantra) => {
    setSelected(m);
    const next = [m.id, ...recent.filter(id => id !== m.id)].slice(0, 8);
    setRecent(next); localStorage.setItem(readKey, JSON.stringify(next));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSaved = (id: string) => {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next); localStorage.setItem(savedKey, JSON.stringify(next));
  };

  const copyText = async (m: Mantra) => {
    await navigator.clipboard.writeText(`${m.title}\n\n${m.text.join("\n")}${m.meaning ? `\n\nഅർത്ഥം:\n${m.meaning}` : ""}`);
    setCopied(true); window.setTimeout(() => setCopied(false), 1600);
  };

  const go = (v: View) => { setView(v); setSelected(null); setQuery(""); setActiveCategory("എല്ലാം"); setMobileMenu(false); };

  return (
    <div className={light ? "app light" : "app"}>
      <header className="topbar">
        <button className="brand" onClick={() => go("home")} aria-label="Mantralokam home">
          <span className="brand-mark">ॐ</span><span><b>മന്ത്രലോകം</b><small>MANTRALOKAM · THE SACRED TEXT LIBRARY</small></span>
        </button>
        <nav className={mobileMenu ? "nav open" : "nav"}>
          <button className={view === "home" ? "nav-active" : ""} onClick={() => go("home")}>ഹോം</button>
          <button className={view === "library" ? "nav-active" : ""} onClick={() => go("library")}>ഗ്രന്ഥശാല</button>
          <button className={view === "saved" ? "nav-active" : ""} onClick={() => go("saved")}>സൂക്ഷിച്ചത്</button>
          <button className={view === "about" ? "nav-active" : ""} onClick={() => go("about")}>വിവരം</button>
        </nav>
        <div className="top-actions">
          <button className="icon-btn" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      {selected ? (
        <main className="reader-wrap">
          <button className="back-link" onClick={() => setSelected(null)}><ArrowLeft size={16}/> ഗ്രന്ഥശാലയിലേക്ക് മടങ്ങുക</button>
          <article className="reader">
            <div className="reader-kicker">{selected.deity} <span>·</span> {selected.category}</div>
            <h1>{selected.title}</h1>
            <p className="reader-intro">{selected.intro}</p>
            <div className="reader-tools">
              <button onClick={() => toggleSaved(selected.id)} className={saved.includes(selected.id) ? "tool-active" : ""}><Bookmark size={16}/>{saved.includes(selected.id) ? "സൂക്ഷിച്ചു" : "സൂക്ഷിക്കുക"}</button>
              <button onClick={() => copyText(selected)}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "പകർത്തി" : "പകർത്തുക"}</button>
              <button onClick={() => setMeaningOpen(!meaningOpen)}><BookOpen size={16}/>{meaningOpen ? "അർത്ഥം മറയ്ക്കുക" : "അർത്ഥം കാണുക"}</button>
            </div>
            <section className="mantra-paper">
              <div className="ornament">✦</div>
              <div className="verse">{selected.text.map((line,i) => <p key={i}>{line}</p>)}</div>
              <div className="ornament">✦</div>
            </section>
            {meaningOpen && selected.meaning && <section className="meaning"><h3>മലയാളത്തിലുള്ള അർത്ഥം</h3><p>{selected.meaning}</p></section>}
            <section className="source-note"><Info size={17}/><div><b>പാഠസ്രോതസ്സും പരിശോധനയും</b><p>{selected.sourceNote}</p><span className={selected.status === "വായനയ്ക്കായി" ? "status status-ok" : "status"}>{selected.status}</span></div></section>
            <div className="reader-bottom"><span>മന്ത്രലോകം · മലയാളം</span><button onClick={() => window.print()}>പ്രിന്റ് ചെയ്യുക</button></div>
          </article>
        </main>
      ) : view === "about" ? (
        <main className="page-container">
          <div className="page-heading"><span className="eyebrow">ABOUT THE LIBRARY</span><h1>മന്ത്രലോകത്തെക്കുറിച്ച്</h1><p>മലയാളത്തിൽ ഹിന്ദു ആത്മീയ ഗ്രന്ഥങ്ങളും പ്രാർത്ഥനകളും വായിക്കാൻ ഒരുക്കിയ സൗജന്യ ഡിജിറ്റൽ ശേഖരം.</p></div>
          <div className="about-grid">
            <div className="about-card"><Sparkles/><h3>ലക്ഷ്യം</h3><p>വിവിധ ദേവതകളുമായി ബന്ധപ്പെട്ട മന്ത്രങ്ങൾ, സ്തോത്രങ്ങൾ, പൂജാപാഠങ്ങൾ എന്നിവ ക്രമീകരിച്ച് വായനക്കാർക്ക് എളുപ്പത്തിൽ ലഭ്യമാക്കുക.</p></div>
            <div className="about-card"><Library/><h3>സൗജന്യവും തുറന്നതും</h3><p>രജിസ്ട്രേഷൻ ആവശ്യമില്ല. ബുക്ക്മാർക്കുകളും വായനാചരിത്രവും നിങ്ങളുടെ ഉപകരണത്തിൽ മാത്രം സൂക്ഷിക്കുന്നു.</p></div>
            <div className="about-card"><Heart/><h3>പാഠശുദ്ധിക്ക് മുൻഗണന</h3><p>പാഠഭേദങ്ങൾ ഉണ്ടാകാം. ഉറപ്പില്ലാത്ത ഉള്ളടക്കം അന്തിമമെന്ന് അവതരിപ്പിക്കാതെ പരിശോധന ആവശ്യമാണ് എന്ന് വ്യക്തമാക്കുന്നു.</p></div>
          </div>
          <div className="notice"><b>പ്രധാന കുറിപ്പ്</b><p>ഈ പതിപ്പിലെ ഉള്ളടക്കം ഒരു പ്രാരംഭ ശേഖരമാണ്; സമ്പൂർണ്ണമോ എല്ലാ സമ്പ്രദായങ്ങൾക്കും ബാധകമോ എന്ന് അവകാശപ്പെടുന്നില്ല. വേദമന്ത്രങ്ങളുടെ സ്വരങ്ങൾ, ആചാരക്രമങ്ങൾ, ദീക്ഷ ആവശ്യമായ മന്ത്രങ്ങൾ എന്നിവയ്ക്ക് അംഗീകൃത ഗുരു/ആചാര്യൻ/പ്രാമാണിക പതിപ്പ് പിന്തുടരുക.</p></div>
        </main>
      ) : (
        <main>
          {view === "home" && <section className="hero">
            <div className="hero-glow"></div><div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-line"></span> A SANCTUARY OF SACRED WORDS <span className="eyebrow-line"></span></div>
              <div className="hero-symbol">ॐ</div>
              <h1>മന്ത്രങ്ങളുടെ<br/><em>ലോകത്തിലേക്ക്</em></h1>
              <p>മലയാളത്തിൽ മന്ത്രങ്ങളും സ്തോത്രങ്ങളും പ്രാർത്ഥനകളും.<br/>അറിവിനും ആത്മചിന്തയ്ക്കുമായി ഒരിടം.</p>
              <button className="gold-button" onClick={() => go("library")}>ഗ്രന്ഥശാലയിലേക്ക് <ChevronRight size={17}/></button>
            </div>
            <div className="hero-bottom"><span>മലയാളം · പാരമ്പര്യം · വായന</span><span>✦</span><span>സൗജന്യ ഡിജിറ്റൽ ശേഖരം</span></div>
          </section>}
          <section className="page-container library-section">
            <div className="section-heading">
              <div><span className="eyebrow">{view === "saved" ? "YOUR PERSONAL COLLECTION" : view === "library" ? "EXPLORE THE COLLECTION" : "DISCOVER THE LIBRARY"}</span><h2>{view === "saved" ? "നിങ്ങൾ സൂക്ഷിച്ചവ" : view === "library" ? "മന്ത്രഗ്രന്ഥശാല" : "ആത്മീയ വായനയുടെ ശേഖരം"}</h2><p>{view === "saved" ? "നിങ്ങളുടെ ഉപകരണത്തിൽ സൂക്ഷിച്ച പ്രാർത്ഥനകൾ." : "ദേവത, വിഭാഗം, പേര് എന്നിവയിലൂടെ തിരഞ്ഞ് വായിക്കുക."}</p></div>
              <div className="count-pill">{filtered.length.toString().padStart(2,"0")} <span>TEXTS</span></div>
            </div>
            <div className="search-box"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="മന്ത്രം, ദേവത, വിഭാഗം എന്നിവ തിരയുക..." /><kbd>SEARCH</kbd></div>
            {view !== "saved" && <div className="category-strip">
              <button className={activeCategory === "എല്ലാം" ? "chip selected" : "chip"} onClick={() => setActiveCategory("എല്ലാം")}>എല്ലാം</button>
              {categories.map(c => <button key={c.name} className={activeCategory === c.name ? "chip selected" : "chip"} onClick={() => setActiveCategory(c.name)}>{c.name}</button>)}
            </div>}
            {view === "home" && !query && activeCategory === "എല്ലാം" && <div className="category-grid">
              {categories.slice(0,8).map((c,i) => <button className="category-card" key={c.name} onClick={() => {setView("library");setActiveCategory(c.name);}}><span className="category-icon">{c.icon}</span><span className="category-name">{c.name}</span><span className="category-desc">{c.description}</span><ChevronRight className="category-arrow" size={16}/></button>)}
            </div>}
            <div className="text-grid">
              {filtered.map((m,i) => <button className="text-card" key={m.id} onClick={() => openMantra(m)}>
                <div className="card-top"><span>{m.deity}</span><span className="card-index">{String(i+1).padStart(2,"0")}</span></div>
                <h3>{m.title}</h3><p>{m.intro}</p>
                <div className="card-bottom"><span>{m.category}</span><span className="read-more">വായിക്കുക <ChevronRight size={15}/></span></div>
              </button>)}
              {filtered.length === 0 && <div className="empty"><Search size={28}/><h3>ഫലം കണ്ടെത്താനായില്ല</h3><p>മറ്റൊരു വാക്ക് ഉപയോഗിച്ച് തിരയുകയോ വിഭാഗം മാറ്റുകയോ ചെയ്യുക.</p><button onClick={() => {setQuery("");setActiveCategory("എല്ലാം");}}>തിരച്ചിൽ മായ്ക്കുക</button></div>}
            </div>
          </section>
        </main>
      )}
      <footer className="footer"><div className="footer-brand"><span>ॐ</span><b>മന്ത്രലോകം</b></div><p>പാരമ്പര്യ പാഠങ്ങളിലേക്കുള്ള ഒരു മലയാളം വായനാശേഖരം.</p><div className="footer-line"></div><small>© {new Date().getFullYear()} MANTRALOKAM · FREE FOR EVERYONE</small></footer>
    </div>
  );
}