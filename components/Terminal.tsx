"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { site, stackGroups } from "@/content/site";
import { experience } from "@/content/experience";
import { education, certificates, languages } from "@/content/education";
import { projects } from "@/content/projects";
import { OPEN_CONTACT, OPEN_PROJECT } from "./ContactModal";
import dynamic from "next/dynamic";
import { scroller } from "@/lib/lenis";

// easter-egg game: loaded only when someone starts it
const Snake = dynamic(() => import("./TerminalSnake"), { ssr: false });

type Loc = "tr" | "en";
type Line = { id: number; el: React.ReactNode };

/* ---------- copy (tr / en) ---------- */
const COPY = {
  en: {
    title: "ata@portfolio — zsh",
    boot: [
      "ata/OS v3.3 · portfolio shell",
      "// mounting ascii planets ............ ok",
      "// loading 5+ years of front-end ..... ok",
      "// warming up claude code pipelines .. ok",
    ],
    hi: "hi, i'm ata. this terminal is the fast way around the site.",
    tip: ["ls", "lists the sections", "cd projects", "jumps there", "/help", "shows everything"],
    pick: "type a command, or click one:",
    help: "available commands",
    hidden: "// psst: a few commands are hidden. poke around.",
    unknown: (c: string) => `command not found: ${c}. try /help`,
    cmds: {
      about: "who is ata",
      experience: "where i've worked",
      projects: "selected work (click one to open it)",
      stack: "tools i use",
      education: "degree, certificates, languages",
      project: "start a project with me",
      contact: "just say hi, no project needed",
      cv: "download my cv (pdf)",
      lang: "switch language: /lang tr | /lang en",
      snake: "play snake right here",
      cd: "jump to a section: /cd projects",
      clear: "clear the screen",
      help: "this list",
    },
    projectsHint: "// click a project to open its details",
    pro: "professional", free: "freelance", wip: "in progress",
    contactLines: ["email", "linkedin", "github", "location"],
    contactForm: "open a message form",
    copy: "copy", copied: "copied!",
    opening: "opening the project form ...",
    openingContact: "opening the message form ...",
    cvReady: "your cv is ready:",
    cvLink: "download ata-bayraktar-cv.pdf",
    langUsage: "usage: /lang tr | /lang en",
    langSame: "already speaking english.",
    langSwitch: "switching to türkçe ...",
    certs: "certificates", langs: "languages",
    stackGroups: { frontend: "front-end", backend: "back-end & cloud", ai: "ai & workflow" },
    // easter eggs
    whoami: "visitor. but you could be my next client → /project",
    sudo: ["[sudo] password for visitor: ********", "access granted. hiring protocol engaged."],
    sudoNo: "nice try. root is ata.",
    rm: "permission denied: this portfolio is load-bearing.",
    exit: "there is no exit, only /help.",
    coffee: "brewing ... ☕ done. productivity +20%.",
    cdList: "experience/  education/  stack/  projects/",
    cdHidden: "// some folders are hidden. try ls -a",
    cdGo: (d: string) => `cd ${d} ✓`,
    cdNo: (d: string) => `cd: ${d}: no such directory`,
    cdSecret: ["~/.secret: a locked vault hums in the dark.", "type: vault"],
    vault: { start: "VAULT · guess the pin (1–100). q to give up.", up: "too low ↑", down: "too high ↓", nan: "numbers only (1–100), or q", win: (n: number, t: number) => `click. vault opened: ${n} in ${t} tries.`, prize: "prize: you get first dibs on my calendar → /project", quit: (n: number) => `vault locked again. the pin was ${n}.` },
    hello: "hey! nice to have you here. /help shows what i can do.",
    answer: "42. now, what was the question?",
    ping: "pong · 1ms · ata is online",
    snakeBye: (s: number) => `game over · score ${s}. type /snake to play again.`,
  },
  tr: {
    title: "ata@portfolio — zsh",
    boot: [
      "ata/OS v3.3 · portfolyo kabuğu",
      "// ascii gezegenler yükleniyor ......... tamam",
      "// 5+ yıllık front-end yükleniyor ...... tamam",
      "// claude code pipeline'ları ısınıyor .. tamam",
    ],
    hi: "selam, ben ata. bu terminal sitede gezinmenin en hızlı yolu.",
    tip: ["ls", "bölümleri listeler", "cd projeler", "oraya götürür", "/help", "hepsini gösterir"],
    pick: "bir komut yaz ya da birine tıkla:",
    help: "komutlar",
    hidden: "// psst: birkaç gizli komut var. kurcala.",
    unknown: (c: string) => `komut bulunamadı: ${c}. /help yaz`,
    cmds: {
      about: "ata kimdir",
      experience: "nerelerde çalıştım",
      projects: "seçili işler (tıklayınca açılır)",
      stack: "kullandığım teknolojiler",
      education: "eğitim, sertifikalar, diller",
      project: "benimle proje başlat",
      contact: "sadece merhaba de, proje şart değil",
      cv: "cv'mi indir (pdf)",
      lang: "dil değiştir: /lang tr | /lang en",
      snake: "terminalde yılan oyunu",
      cd: "bir bölüme git: /cd projeler",
      clear: "ekranı temizle",
      help: "bu liste",
    },
    projectsHint: "// detayını görmek için bir projeye tıkla",
    pro: "profesyonel", free: "serbest", wip: "yapım aşamasında",
    contactLines: ["e-posta", "linkedin", "github", "konum"],
    contactForm: "mesaj formunu aç",
    copy: "kopyala", copied: "kopyalandı!",
    opening: "proje formu açılıyor ...",
    openingContact: "mesaj formu açılıyor ...",
    cvReady: "cv'n hazır:",
    cvLink: "ata-bayraktar-cv.pdf indir",
    langUsage: "kullanım: /lang tr | /lang en",
    langSame: "zaten türkçe konuşuyoruz.",
    langSwitch: "switching to english ...",
    certs: "sertifikalar", langs: "diller",
    stackGroups: { frontend: "front-end", backend: "back-end & bulut", ai: "yapay zekâ & iş akışı" },
    whoami: "ziyaretçi. ama bir sonraki müşterim olabilirsin → /project",
    sudo: ["[sudo] visitor için parola: ********", "erişim verildi. işe alım protokolü başlatıldı."],
    sudoNo: "güzel deneme. root burada ata.",
    rm: "izin reddedildi: bu portfolyo taşıyıcı kolon.",
    exit: "çıkış yok, sadece /help var.",
    coffee: "demleniyor ... ☕ hazır. verim +%20.",
    cdList: "deneyim/  egitim/  teknolojiler/  projeler/",
    cdHidden: "// bazı klasörler gizli. ls -a dene",
    cdGo: (d: string) => `cd ${d} ✓`,
    cdNo: (d: string) => `cd: ${d}: böyle bir klasör yok`,
    cdSecret: ["~/.secret: karanlıkta kilitli bir kasa vınlıyor.", "yaz: vault"],
    vault: { start: "KASA · şifreyi tahmin et (1–100). pes etmek için q.", up: "çok düşük ↑", down: "çok yüksek ↓", nan: "sadece sayı (1–100) ya da q", win: (n: number, t: number) => `klik. kasa açıldı: ${n}, ${t} denemede.`, prize: "ödülün: takvimimde öncelik senin → /project", quit: (n: number) => `kasa yeniden kilitlendi. şifre ${n} idi.` },
    hello: "selam! hoş geldin. /help ile neler yapabildiğimi görebilirsin.",
    answer: "42. peki soru neydi?",
    ping: "pong · 1ms · ata çevrimiçi",
    snakeBye: (s: number) => `oyun bitti · skor ${s}. tekrar oynamak için /snake yaz.`,
  },
} as const;

const LISTED = ["about", "experience", "projects", "stack", "education", "project", "contact", "cv", "snake", "cd", "lang", "clear", "help"] as const;
// /cd accepts english and turkish folder names
const DIRS: Record<string, string> = { experience: "experience", deneyim: "experience", education: "education", egitim: "education", "eğitim": "education", stack: "stack", teknolojiler: "stack", projects: "projects", projeler: "projects", "..": "top", "~": "top", "/": "top" };
const QUICK = ["about", "projects", "project", "contact", "help"] as const;

export default function Terminal({ className = "" }: { className?: string }) {
  const loc = useLocale() as Loc;
  const c = COPY[loc];
  const th = useTranslations("hero");
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [game, setGame] = useState(false);
  const nextId = useRef(0);
  const body = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const hist = useRef<string[]>([]);
  const hIdx = useRef(-1);
  const exec = useRef<(raw: string) => void>(() => {});
  const vault = useRef<{ n: number; tries: number } | null>(null);
  const [vaultOn, setVaultOn] = useState(false);

  const push = useCallback((...els: React.ReactNode[]) => {
    setLines((ls) => [...ls, ...els.map((el) => ({ id: nextId.current++, el }))]);
  }, []);

  /* ---------- small building blocks ---------- */
  const Cmd = ({ name, label }: { name: string; label?: string }) => (
    <button type="button" className="tn-cmd" onClick={() => exec.current(name)}>{label ?? `/${name}`}</button>
  );
  const Dim = ({ children }: { children: React.ReactNode }) => <span className="text-ash/70">{children}</span>;
  const Head = ({ children }: { children: React.ReactNode }) => <div className="tn mt-1">{children}</div>;
  const Copy = ({ text }: { text: string }) => {
    const [ok, setOk] = useState(false);
    return (
      <button type="button" className="tn-cmd ml-2" onClick={() => { navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1400); }); }}>
        [{ok ? c.copied : c.copy}]
      </button>
    );
  };

  /* ---------- commands ---------- */
  const run = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    push(<div><span className="tn">{vault.current ? "vault" : "ata"}</span> <span className="text-signal">&gt;</span> <span className="text-bone">{text}</span></div>);
    hist.current = [text, ...hist.current.filter((h) => h !== text)].slice(0, 30);
    hIdx.current = -1;
    const [head, ...args] = text.toLowerCase().replace(/^\//, "").split(/\s+/);
    const cmd = head === "whoami" && args.length === 0 ? "whoami" : head;

    // inside the secret vault game, input is a guess
    if (vault.current) {
      const v = vault.current;
      if (head === "q" || head === "quit" || head === "exit") { push(<Dim>{c.vault.quit(v.n)}</Dim>); vault.current = null; setVaultOn(false); return; }
      const g = Number(head);
      if (!Number.isInteger(g) || g < 1 || g > 100) { push(<Dim>{c.vault.nan}</Dim>); return; }
      v.tries += 1;
      if (g === v.n) { push(<div className="tn">{c.vault.win(v.n, v.tries)}</div>, <div className="text-bone/90">{c.vault.prize}</div>); vault.current = null; setVaultOn(false); }
      else push(<div className="text-bone/90">{g < v.n ? c.vault.up : c.vault.down}</div>);
      return;
    }

    switch (cmd) {
      case "help":
        push(
          <Head>{c.help}</Head>,
          <div className="grid grid-cols-[11ch_1fr] gap-x-3">
            {LISTED.map((k) => <Fragment key={k}><Cmd name={k} /><Dim>{c.cmds[k]}</Dim></Fragment>)}
          </div>,
          <Dim>{c.hidden}</Dim>,
        );
        break;
      case "about":
        push(<Head>{site.name} · Front-End Focused Full Stack Developer</Head>, <div className="text-bone/90">{th("info1")}</div>, <div className="text-bone/90">{th("info2")}</div>, <div><Dim>→ </Dim><Cmd name="experience" /> <Cmd name="projects" /> <Cmd name="contact" /></div>);
        break;
      case "experience":
        push(
          <Head>{c.cmds.experience}</Head>,
          ...experience.map((e) => (
            <div key={e.slug}><span className="text-bone">{e.role[loc]}</span> <Dim>— {e.name[loc]} · {e.period[loc]}</Dim></div>
          )),
        );
        break;
      case "projects": {
        const row = (p: (typeof projects)[number], i: number) => (
          <div key={p.slug} className="flex gap-2">
            <Dim>{String(i + 1).padStart(2, "0")}</Dim>
            <button type="button" className="tn-cmd text-left" onClick={() => window.dispatchEvent(new CustomEvent("ata:open-detail", { detail: p.slug }))}>{p.slug === "kizlarsoruyor" ? "KS / GAG" : p.name}</button>
            <Dim>{p.status === "in-progress" ? `· ${c.wip}` : `· ${p.stack.slice(0, 3).join(" · ")}`}</Dim>
          </div>
        );
        const pro = projects.filter((p) => p.kind === "corporate"), free = projects.filter((p) => p.kind === "freelance");
        push(<Head>{c.pro}</Head>, ...pro.map(row), <Head>{c.free}</Head>, ...free.map((p, i) => row(p, i + pro.length)), <Dim>{c.projectsHint}</Dim>);
        break;
      }
      case "stack":
        push(...(Object.keys(stackGroups) as (keyof typeof stackGroups)[]).map((g) => (
          <div key={g}><span className="tn">{c.stackGroups[g]}</span> <Dim>›</Dim> <span className="text-bone/90">{stackGroups[g].map((t) => t.name).join(" · ")}</span></div>
        )));
        break;
      case "education":
        push(
          <Head>{education.school[loc]}</Head>,
          <div className="text-bone/90">{education.degree[loc]} <Dim>· {education.years}</Dim></div>,
          <Head>{c.certs}</Head>,
          ...certificates.map((x) => <div key={x.code}><span className="text-bone">ISO/IEC {x.code}</span> <Dim>· {x.title[loc]} · {x.year}</Dim></div>),
          <div><span className="tn">{c.langs}</span> <Dim>›</Dim> <span className="text-bone/90">{languages.map((l) => l[loc]).join(" · ")}</span></div>,
        );
        break;
      case "project":
        push(<Dim>{c.opening}</Dim>);
        setTimeout(() => window.dispatchEvent(new Event(OPEN_PROJECT)), 350);
        break;
      case "contact": {
        const rows: [string, React.ReactNode, string?][] = [
          [c.contactLines[0], <a key="m" className="tn-link" href={`mailto:${site.email}`}>{site.email}</a>, site.email],
          [c.contactLines[1], <a key="l" className="tn-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/ata-bayraktar</a>],
          [c.contactLines[2], <a key="g" className="tn-link" href={site.github} target="_blank" rel="noopener noreferrer">github.com/atabayraktar</a>],
          [c.contactLines[3], <span key="c" className="text-bone/90">{site.location.city}, TR</span>],
        ];
        push(
          <div className="grid grid-cols-[9ch_1fr] gap-x-3">
            {rows.map(([k, v, cp]) => <Fragment key={k}><Dim>{k}</Dim><span>{v}{cp && <Copy text={cp} />}</span></Fragment>)}
          </div>,
          <div><Dim>→ </Dim><button type="button" className="tn-cmd" onClick={() => { push(<Dim>{c.openingContact}</Dim>); window.dispatchEvent(new Event(OPEN_CONTACT)); }}>{c.contactForm}</button> <Dim>·</Dim> <Cmd name="project" /></div>,
        );
        break;
      }
      case "cv":
        push(<div><Dim>{c.cvReady} </Dim><a className="tn-link" href={site.cv[loc]} download>{c.cvLink}</a></div>);
        break;
      case "lang": {
        const to = args[0];
        if (to !== "tr" && to !== "en") { push(<Dim>{c.langUsage}</Dim>); break; }
        if (to === loc) { push(<Dim>{c.langSame}</Dim>); break; }
        push(<Dim>{c.langSwitch}</Dim>);
        document.documentElement.setAttribute("data-switching", "");
        setTimeout(() => router.push(`/${to}`, { scroll: false }), 250);
        break;
      }
      case "clear":
        setLines([]);
        break;
      /* ---------- easter eggs (not listed in /help) ---------- */
      case "whoami": push(<div className="text-bone/90">{c.whoami}</div>); break;
      case "sudo":
        if (args.join(" ").includes("hire")) {
          push(<Dim>{c.sudo[0]}</Dim>, <div className="tn">{c.sudo[1]}</div>);
          setTimeout(() => window.dispatchEvent(new Event(OPEN_PROJECT)), 900);
        } else push(<div className="text-bone/90">{c.sudoNo} <Dim>(sudo hire ata?)</Dim></div>);
        break;
      case "rm": push(<div className="text-bone/90">{c.rm}</div>); break;
      case "exit": push(<div className="text-bone/90">{c.exit}</div>); break;
      case "coffee": push(<div className="text-bone/90">{c.coffee}</div>); break;
      case "ls":
        // ls lists the site sections as folders; ls -a also reveals the hidden one
        push(<div className="tn">{c.cdList}{args.some((a) => a.startsWith("-") && a.includes("a")) ? "  .secret/" : ""}</div>);
        if (!args.length) push(<Dim>{c.cdHidden}</Dim>);
        break;
      case "cd": {
        const d = (args[0] ?? "").replace(/(.)\/$/, "$1");
        const home = !d;
        if (d === ".secret" || d === "secret") { push(<div className="text-bone/90">{c.cdSecret[0]}</div>, <div><Dim>{c.cdSecret[1].replace("vault", "")}</Dim><Cmd name="vault" label="vault" /></div>); break; }
        const id = home ? "top" : DIRS[d];
        if (!id) { push(<div className="text-bone/90">{c.cdNo(d)}</div>); break; }
        push(<Dim>{c.cdGo(d || "~")}</Dim>);
        const el = document.getElementById(id);
        if (el) {
          const off = -(parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
          if (scroller.current) scroller.current.scrollTo(id === "top" ? 0 : el, { offset: off });
          else el.scrollIntoView({ behavior: "smooth" });
        }
        break;
      }
      case "vault":
        vault.current = { n: 1 + Math.floor(Math.random() * 100), tries: 0 };
        setVaultOn(true);
        push(<div className="tn">{c.vault.start}</div>);
        break;
      case "hello": case "hi": case "selam": case "merhaba": push(<div className="text-bone/90">{c.hello}</div>); break;
      case "42": push(<div className="text-bone/90">{c.answer}</div>); break;
      case "ping": push(<div className="text-bone/90">{c.ping}</div>); break;
      case "snake": case "game": setGame(true); break;
      default:
        push(<div className="text-bone/90">{c.unknown(head)}</div>);
    }
  };
  useEffect(() => { exec.current = run; });

  /* ---------- boot sequence ---------- */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seq: React.ReactNode[] = [
      ...c.boot.map((b, i) => <div key={`b${i}`} className={i ? "text-ash/70" : "tn font-bold"}>{b}</div>),
      <div key="hi" className="mt-2 text-bone">{c.hi}</div>,
      <div key="tip" className="text-ash/70">{"// "}{[0, 2, 4].map((i) => <Fragment key={i}>{i > 0 && " · "}<button type="button" className="tn-cmd" onClick={() => exec.current(c.tip[i])}>{c.tip[i]}</button> {c.tip[i + 1]}</Fragment>)}</div>,
      <div key="pick" className="text-ash/70">{c.pick}</div>,
      <div key="quick" className="flex flex-wrap gap-x-3">{QUICK.map((q) => <button key={q} type="button" className="tn-cmd" onClick={() => exec.current(q)}>/{q}</button>)}</div>,
    ];
    // timers are cleared on cleanup, so a dev StrictMode double-mount boots exactly once
    const timers = seq.map((el, i) => setTimeout(() => push(el), reduced ? 0 : 260 + i * 230));
    return () => timers.forEach(clearTimeout);
    // boot runs once per mount; copy changes remount the terminal via the locale key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // iOS Safari zooms into any input under 16px when it gets focus; maximum-scale=1 stops that zoom.
  // iOS only: there pinch-zoom still works with it, while on Android it would block pinch-zoom too.
  useEffect(() => {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    if (!ios || !meta || meta.content.includes("maximum-scale")) return;
    meta.content += ", maximum-scale=1";
  }, []);

  // after a game ends, hand the keyboard back to the prompt once it has re-mounted
  const played = useRef(false);
  useEffect(() => { if (!game && played.current) { played.current = false; field.current?.focus({ preventScroll: true }); } }, [game]);

  // keep the newest line in view
  useEffect(() => { const b = body.current; if (b) b.scrollTop = b.scrollHeight; }, [lines, game]);

  /* ---------- keyboard: history + tab completion ---------- */
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { e.preventDefault(); run(input); setInput(""); return; }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const n = hist.current.length;
      if (!n) return;
      hIdx.current = e.key === "ArrowUp" ? Math.min(hIdx.current + 1, n - 1) : Math.max(hIdx.current - 1, -1);
      setInput(hIdx.current < 0 ? "" : hist.current[hIdx.current]);
      return;
    }
    if (e.key === "Tab") {
      const q = input.trim().toLowerCase().replace(/^\//, "");
      if (!q || q.includes(" ")) return;
      e.preventDefault();
      const hits = [...LISTED].filter((k) => k.startsWith(q));
      if (hits.length === 1) setInput(`/${hits[0]}${hits[0] === "lang" ? " " : ""}`);
      else if (hits.length > 1) push(<div className="flex flex-wrap gap-x-3">{hits.map((h) => <Cmd key={h} name={h} />)}</div>);
    }
    if (e.key === "l" && e.ctrlKey) { e.preventDefault(); setLines([]); }
  };

  const endGame = (score: number) => {
    setGame(false);
    push(<div className="text-bone/90">{c.snakeBye(score)}</div>);
    played.current = true;
  };

  return (
    <div className={`term flex flex-col ${className}`} aria-label="Terminal">
      {/* title bar */}
      <div className="flex h-9 shrink-0 items-center gap-3 border-b border-signal/25 px-3">
        <span className="flex gap-1.5" aria-hidden><i className="term-dot" /><i className="term-dot" /><i className="term-dot" /></span>
        <span className="mono flex-1 truncate text-center text-[0.72rem] text-ash">{c.title}</span>
        <span className="mono text-[0.72rem] text-ash/60" aria-hidden>{loc}</span>
      </div>
      {/* output */}
      <div
        ref={body}
        data-lenis-prevent
        role="log"
        aria-live="polite"
        onClick={(e) => { if (!(e.target as HTMLElement).closest("button,a") && !game) field.current?.focus({ preventScroll: true }); }}
        className="term-body mono relative flex-1 overflow-y-auto px-4 py-3 text-[0.78rem] leading-[1.65]"
      >
        {lines.map((l) => <div key={l.id}>{l.el}</div>)}
        {game ? (
          <Snake loc={loc} onExit={endGame} />
        ) : (
          <label className="mt-1 flex items-center gap-2">
            <span className="tn shrink-0">{vaultOn ? "vault" : "ata"} <span className="text-signal">&gt;</span></span>
            {/* the input is really 16px (iOS Safari zooms into anything smaller) and scaled down to the terminal's size */}
            <span className="term-input-box relative min-w-0 flex-1">
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              aria-label={loc === "tr" ? "terminal komutu" : "terminal command"}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={vaultOn ? "1–100" : lines.length ? "/help" : ""}
              className="term-input bg-transparent text-bone outline-none placeholder:text-ash/35"
            />
            </span>
          </label>
        )}
      </div>
    </div>
  );
}
