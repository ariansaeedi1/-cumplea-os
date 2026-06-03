import { useState, useEffect, useRef } from "react";

/* ── Config ── */
const BOT_TOKEN = "8886778863:AAECPzaKK8jxm2beAm-YTDK-BbD91QWMgsk";
const CHAT_ID = "230479963";
const LOCKER_ADDRESS = "C/ de Casanova, 29, Barcelona";
const LOCKER_MAPS = "https://maps.google.com/?q=Carrer+de+Casanova+29+Barcelona";
const LOCKER_CABINET = "48";

/* ── Colors ── */
const C = {
  bg: "#0c0c14", bg2: "#13131f", card: "#17172a",
  border: "rgba(255,255,255,0.07)", accent: "#ff4f7b",
  accentGlow: "rgba(255,79,123,0.25)", amber: "#ffb347",
  text: "#f0f0f8", sub: "#6b6b8a", muted: "#2e2e45",
  success: "#3ecf8e", error: "#ff5a5a",
};

/* ── Translations ── */
const T = {
  fa: {
    happyBirthday: "تولدت مبارک",
    chooseLanguage: "زبانت رو انتخاب کن:",
    start: "شروع کن ✦",
    photoTitle: "تایید هویت 🔐",
    photoText: "برای ادامه، عکس مورد‌علاقه‌ترین عضو آرین رو آپلود کن 😏",
    photoBtn: "انتخاب عکس 📎",
    photoSending: "⏳ در حال تأیید...",
    photoVerified: "تایید شد ✓",
    photoContinue: "ادامه",
    videoTitle: "یه پیام داری 🎬",
    videoPlaceholder: "ویدیو هنوز آماده نیست.\nاز پنل ادمین لینک یوتیوب رو اضافه کن.",
    videoContinue: "ادامه",
    q1of3: "سوال ۱ از ۳ 💭",
    q2of3: "سوال ۲ از ۳ 💭",
    q3of3: "سوال ۳ از ۳ 💭",
    opts: ["الف", "ب", "ج", "د"],
    wrongAns: "❌ اشتباهه، دوباره امتحان کن",
    codeLabel: "بخشی از کد کادوته:",
    continueBtn: "ادامه →",
    lockerTitle: "کد کادوته! 🎁",
    lockerCodeLabel: "کد:",
    lockerAddrLabel: "آدرس:",
    lockerHint: "تابلوی جایی که میری سبزه — هر جا کد خواست همینی که به دست آوردی رو بزن",
    lockerMapsBtn: "🗺️ مسیریابی",
    lockerDone: "کادومو گرفتم ✓",
    video2Title: "یه کادوی دیگه هم داری 🎁",
    video2Continue: "ادامه",
    finalTitle: "حالا زنگ بزن! 📞",
    finalSub: "می‌دونی چیکار کنی 😉",
    finalHint: "رمز رو بگو و منتظر باش:",
    adminTitle: "ویرایش",
    adminSave: "ذخیره ✓",
    adminPassPlaceholder: "رمز ادمین",
    adminLogin: "ورود",
    adminWrongPass: "رمز اشتباهه",
    nameLabel: "اسم",
    vid1Label: "لینک ویدیو ۱ (یوتیوب)",
    vid2Label: "لینک ویدیو ۲ (یوتیوب)",
    vid3Label: "لینک ویدیو نهایی (یوتیوب)",
    callTitle: "حالا زنگ بزن! 📞",
    callSub: "می‌دونی چیکار کنی 😉",
    callHint: "رمز رو بگو و منتظر باش:",
    callContinue: "زنگ زدم ✓",
    waitTitle: "صبر کن... ⏳",
    waitText: "فقط و فقط وقتی کادوی دومت رو گرفتی، برو مرحله بعد.",
    waitBtn: "کادومو گرفتم، ادامه 🎁",
    finalVideoTitle: "یه پیام آخر از آرین 🎬",
    finalVideoContinue: "ادامه",
  },
  es: {
    happyBirthday: "¡Feliz Cumpleaños!",
    chooseLanguage: "Elige tu idioma:",
    start: "Empezar ✦",
    photoTitle: "Verificación de identidad 🔐",
    photoText: "Para continuar, sube una foto del miembro favorito de Arian 😏",
    photoBtn: "Elegir foto 📎",
    photoSending: "⏳ Verificando...",
    photoVerified: "¡Verificado! ✓",
    photoContinue: "Continuar",
    videoTitle: "Tienes un mensaje 🎬",
    videoPlaceholder: "El vídeo aún no está listo.\nAñade el enlace de YouTube desde el panel de admin.",
    videoContinue: "Continuar",
    q1of3: "Pregunta 1 de 3 💭",
    q2of3: "Pregunta 2 de 3 💭",
    q3of3: "Pregunta 3 de 3 💭",
    opts: ["A", "B", "C", "D"],
    wrongAns: "❌ Incorrecto, inténtalo de nuevo",
    codeLabel: "Esta es tu parte del código:",
    continueBtn: "Continuar →",
    lockerTitle: "¡El código de tu regalo! 🎁",
    lockerCodeLabel: "Código:",
    lockerAddrLabel: "Dirección:",
    lockerHint: "El cartel del sitio al que vas es verde — donde te pidan un código, usa este que has conseguido",
    lockerMapsBtn: "🗺️ Cómo llegar",
    lockerDone: "¡Ya tengo mi regalo! ✓",
    video2Title: "Hay otro regalo para ti 🎁",
    video2Continue: "Continuar",
    finalTitle: "¡Llama ahora! 📞",
    finalSub: "Ya sabes qué hacer 😉",
    finalHint: "Di el código y espera:",
    adminTitle: "Editar",
    adminSave: "Guardar ✓",
    adminPassPlaceholder: "Contraseña admin",
    adminLogin: "Entrar",
    adminWrongPass: "Contraseña incorrecta",
    nameLabel: "Nombre",
    vid1Label: "Enlace vídeo 1 (YouTube)",
    vid2Label: "Enlace vídeo 2 (YouTube)",
    vid3Label: "Enlace vídeo final (YouTube)",
    callTitle: "¡Llama ahora! 📞",
    callSub: "Ya sabes qué hacer 😉",
    callHint: "Di el código y espera:",
    callContinue: "Ya llamé ✓",
    waitTitle: "Espera... ⏳",
    waitText: "Solo cuando hayas recibido tu segundo regalo, pasa al siguiente paso.",
    waitBtn: "Ya tengo mi regalo, continuar 🎁",
    finalVideoTitle: "Un último mensaje de Arian 🎬",
    finalVideoContinue: "Continuar",
  },
};

/* ── Quiz Data ── */
const QUIZZES = [
  {
    fa: {
      q: "من چرا تو رو انتخاب کردم؟",
      opts: [
        "خوشگلی و سکسی",
        "بانمکی و دیوانه",
        "قلبت پاکه و می‌تونم تو چشات اینو ببینم",
        "شست پات از انگشت کناریش کوتاه‌تر نیست",
      ],
    },
    es: {
      q: "¿Por qué te elegí a ti?",
      opts: [
        "Eres guapa y sexy",
        "Eres graciosa y un poco loca",
        "Tu corazón es puro y puedo verlo en tus ojos",
        "Tu dedo gordo del pie no es más corto que el de al lado",
      ],
    },
    correct: 3,
    code: "583",
  },
  {
    fa: {
      q: "تو چرا منو انتخاب کردی؟",
      opts: [
        "باهوش و بامزم",
        "خوشتیپم و خوب‌چیزی‌ام",
        "مردانگیم بالاس",
        "انقدر زیاده که در این مقال نمی‌گنجه",
      ],
    },
    es: {
      q: "¿Por qué me elegiste a mí?",
      opts: [
        "Eres inteligente y gracioso",
        "Eres guapo y... bueno en todo",
        "Tienes mucha masculinidad",
        "Son tantas razones que no caben en este mensaje",
      ],
    },
    correct: 3,
    code: "593",
  },
  {
    fa: {
      q: "امشب و فقط امشب چند تا دوستت دارم؟",
      opts: ["۱۹.۹۷", "۱۹.۹۸", "۱۹.۹۹", "۲۰"],
    },
    es: {
      q: "¿Cuántos 'te quiero' te digo esta noche, y solo esta noche?",
      opts: ["19.97", "19.98", "19.99", "20"],
    },
    correct: 3,
    code: "742",
  },
];

/* ── CSS ── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; background: #0c0c14; }
  input, textarea, button { font-family: inherit; }
  input:focus, textarea:focus { outline: none; }
  ::-webkit-scrollbar { display: none; }
  @keyframes fadeUp  { from{opacity:0;transform:translateY(16px);} to{opacity:1;transform:translateY(0);} }
  @keyframes fadeIn  { from{opacity:0;} to{opacity:1;} }
  @keyframes shake   { 0%,100%{transform:translateX(0);} 20%{transform:translateX(-7px);} 60%{transform:translateX(7px);} }
  @keyframes pop     { 0%{transform:scale(.88);opacity:0;} 60%{transform:scale(1.04);} 100%{transform:scale(1);opacity:1;} }
  @keyframes float   { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
  @keyframes glow    { 0%,100%{box-shadow:0 0 20px rgba(255,79,123,.25);} 50%{box-shadow:0 0 36px rgba(255,79,123,.5);} }
  @keyframes blob    { 0%,100%{transform:translate(0,0);} 33%{transform:translate(15px,-20px);} 66%{transform:translate(-10px,10px);} }
  @keyframes codeIn  { 0%{transform:scale(.7) rotate(-4deg);opacity:0;} 65%{transform:scale(1.08) rotate(1deg);} 100%{transform:scale(1) rotate(0);opacity:1;} }
  .au  { animation: fadeUp .45s cubic-bezier(.22,1,.36,1) both; }
  .ai  { animation: fadeIn .4s ease both; }
  .ap  { animation: pop .5s cubic-bezier(.22,1,.36,1) both; }
  .as  { animation: shake .4s ease; }
  .fl  { animation: float 3s ease-in-out infinite; }
  .gl  { animation: glow 2.5s ease-in-out infinite; }
  .ci  { animation: codeIn .6s cubic-bezier(.22,1,.36,1) both; }
  @keyframes confettiFall {
    0%   { transform: translateY(-20px) rotate(0deg) scaleX(1);  opacity: 1; }
    80%  { opacity: 1; }
    100% { transform: translateY(105vh) rotate(720deg) scaleX(.5); opacity: 0; }
  }
  @keyframes firework {
    0%   { transform: scale(0);   opacity: 0; }
    40%  { transform: scale(1);   opacity: 1; }
    100% { transform: scale(2.5); opacity: 0; }
  }
`;


/* ── Helpers ── */
const embedUrl = (url) => {
  if (!url) return "";
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^&?/]+)/);
  return m ? `https://www.youtube.com/embed/${m[1]}?rel=0` : url;
};

const sendToTelegram = async (file) => {
  try {
    const fd = new FormData();
    fd.append("chat_id", CHAT_ID);
    fd.append("photo", file);
    fd.append("caption", "🎂 Birthday App — تایید هویت");
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, { method: "POST", body: fd });
  } catch {}
};

/* ── Shared button style ── */
const PBtn = ({ children, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled} className="gl"
    style={{
      width: "100%", background: disabled ? C.muted : C.accent, color: "#fff",
      border: "none", borderRadius: 14, padding: "15px", fontSize: ".97rem",
      fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer",
      transition: "filter .2s", animation: disabled ? "none" : undefined,
    }}
    onMouseOver={e => { if (!disabled) e.currentTarget.style.filter = "brightness(1.1)"; }}
    onMouseOut={e => { e.currentTarget.style.filter = "brightness(1)"; }}
  >{children}</button>
);

/* ── Blobs ── */
const Blobs = () => (
  <>
    <div style={{ position: "fixed", top: -120, right: -80, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,79,123,.18) 0%,transparent 65%)", animation: "blob 10s ease-in-out infinite", pointerEvents: "none", zIndex: 0 }} />
    <div style={{ position: "fixed", bottom: -80, left: -60, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,179,71,.12) 0%,transparent 65%)", animation: "blob 13s ease-in-out infinite reverse", pointerEvents: "none", zIndex: 0 }} />
  </>
);

/* ── Step Components ── */

function PhotoStep({ t, onNext }) {
  const [phase, setPhase] = useState("idle");
  const [preview, setPreview] = useState(null);
  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setPhase("sending");
    await sendToTelegram(file);
    setPhase("done");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ color: "rgba(240,240,248,.7)", lineHeight: 1.85, fontSize: ".93rem", marginBottom: "1.4rem" }}>
        {t.photoText}
      </p>
      {phase === "idle" && (
        <label style={{
          display: "block", width: "100%", background: C.accent, color: "#fff",
          border: "none", borderRadius: 14, padding: "15px", fontSize: ".97rem",
          fontWeight: 600, cursor: "pointer", textAlign: "center",
          boxShadow: "0 0 20px rgba(255,79,123,.25)",
        }}>
          {t.photoBtn}
          <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
        </label>
      )}
      {phase !== "idle" && preview && (
        <>
          <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: "1rem", border: `2px solid ${phase === "done" ? C.success : C.border}`, transition: "border-color .4s" }}>
            <img src={preview} alt="" style={{ width: "100%", maxHeight: 240, objectFit: "cover", display: "block" }} />
          </div>
          {phase === "sending" && <p style={{ color: C.sub, fontSize: ".85rem", marginBottom: "1rem" }}>{t.photoSending}</p>}
          {phase === "done" && (
            <>
              <p className="ai" style={{ color: C.success, fontWeight: 600, fontSize: "1rem", marginBottom: "1rem" }}>{t.photoVerified}</p>
              <PBtn onClick={onNext}>{t.photoContinue} →</PBtn>
            </>
          )}
        </>
      )}
    </div>
  );
}

function VideoStep({ t, url, onNext, btnText }) {
  const embed = embedUrl(url);
  return (
    <div>
      {embed ? (
        <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: "1rem", border: `1px solid ${C.border}`, position: "relative", paddingBottom: "56.25%", height: 0 }}>
          <iframe src={embed} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope" allowFullScreen title="v" />
        </div>
      ) : (
        <div style={{ borderRadius: 16, border: `1px dashed ${C.muted}`, padding: "2.5rem 1rem", textAlign: "center", marginBottom: "1rem" }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🎬</div>
          <p style={{ color: C.sub, fontSize: ".85rem", whiteSpace: "pre-line" }}>{t.videoPlaceholder}</p>
        </div>
      )}
      {onNext && <PBtn onClick={onNext}>{btnText}</PBtn>}
    </div>
  );
}

function QuizStep({ t, quizIndex, onNext }) {
  const quiz = QUIZZES[quizIndex];
  const content = quiz[t === T.fa ? "fa" : "es"];
  const [wrongIdx, setWrongIdx] = useState(null);
  const [phase, setPhase] = useState("quiz"); // quiz | reveal

  const handleSelect = (idx) => {
    if (phase === "reveal") return;
    if (idx === quiz.correct) {
      setPhase("reveal");
    } else {
      setWrongIdx(idx);
      setTimeout(() => setWrongIdx(null), 900);
    }
  };

  if (phase === "reveal") return (
    <div style={{ textAlign: "center" }}>
      <p style={{ color: C.sub, fontSize: ".82rem", marginBottom: "1rem", letterSpacing: ".03em" }}>{t.codeLabel}</p>
      <div className="ci" style={{
        background: `linear-gradient(135deg, ${C.accent}, ${C.amber})`,
        borderRadius: 22, padding: "2rem 1.5rem", marginBottom: "1.6rem",
        boxShadow: `0 0 60px rgba(255,79,123,.35)`,
      }}>
        <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "3.8rem", fontWeight: 800, color: "#fff", letterSpacing: ".12em" }}>
          {quiz.code}
        </p>
      </div>
      <PBtn onClick={onNext}>{t.continueBtn}</PBtn>
    </div>
  );

  const isRtl = t === T.fa;
  return (
    <div>
      <p style={{ color: "rgba(240,240,248,.85)", lineHeight: 1.85, fontSize: ".95rem", textAlign: "center", marginBottom: "1.4rem", fontWeight: 500 }}>
        {content.q}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {content.opts.map((opt, idx) => (
          <button key={idx} onClick={() => handleSelect(idx)}
            className={wrongIdx === idx ? "as" : ""}
            style={{
              background: wrongIdx === idx ? "rgba(255,90,90,.12)" : C.bg2,
              border: `1.5px solid ${wrongIdx === idx ? C.error : C.border}`,
              borderRadius: 14, padding: "13px 16px",
              color: wrongIdx === idx ? C.error : C.text,
              fontSize: ".92rem", cursor: "pointer",
              textAlign: isRtl ? "right" : "left",
              transition: "all .2s", direction: isRtl ? "rtl" : "ltr",
              display: "flex", alignItems: "center", gap: 10,
            }}>
            <span style={{ color: C.sub, fontSize: ".78rem", fontWeight: 600, minWidth: 20, textAlign: "center" }}>
              {t.opts[idx]}
            </span>
            <span style={{ flex: 1 }}>{opt}</span>
          </button>
        ))}
      </div>
      {wrongIdx !== null && (
        <p className="ai" style={{ color: C.error, textAlign: "center", marginTop: "1rem", fontSize: ".85rem" }}>
          {t.wrongAns}
        </p>
      )}
    </div>
  );
}

function LockerStep({ t, onNext }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        background: "rgba(255,79,123,.08)", border: "1px solid rgba(255,79,123,.25)",
        borderRadius: 20, padding: "1.5rem", marginBottom: "1.1rem",
        boxShadow: "0 0 40px rgba(255,79,123,.08)",
      }}>
        <p style={{ color: C.sub, fontSize: ".75rem", marginBottom: ".5rem", letterSpacing: ".06em", textTransform: "uppercase" }}>
          {t.lockerCodeLabel}
        </p>
        <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "2.6rem", fontWeight: 800, color: C.text, letterSpacing: ".15em", direction: "ltr", unicodeBidi: "bidi-override" }}>
          583 593 742
        </p>
      </div>

      <div style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.1rem", marginBottom: ".9rem", textAlign: "left" }}>
        <p style={{ color: C.sub, fontSize: ".72rem", marginBottom: 4 }}>{t.lockerAddrLabel}</p>
        <p style={{ color: C.text, fontWeight: 600, fontSize: ".93rem" }}>{LOCKER_ADDRESS}</p>
      </div>
      <div style={{ background: "rgba(255,179,71,.08)", border: "1px solid rgba(255,179,71,.25)", borderRadius: 16, padding: "1.1rem", marginBottom: ".9rem" }}>
        <p style={{ color: C.amber, fontSize: ".88rem", lineHeight: 1.7, textAlign: "center" }}>
          💡 {t.lockerHint}
        </p>
      </div>

      <a href={LOCKER_MAPS} target="_blank" rel="noreferrer" style={{
        display: "block", background: C.bg2, border: `1px solid ${C.border}`,
        borderRadius: 12, padding: "12px", color: C.text, textDecoration: "none",
        fontSize: ".9rem", fontWeight: 500, marginBottom: "1rem", textAlign: "center",
      }}>
        {t.lockerMapsBtn}
      </a>

      <PBtn onClick={onNext}>{t.lockerDone}</PBtn>
    </div>
  );
}

/* ── Main App ── */
export default function App() {
  const [lang, setLang] = useState(null);
  const [screen, setScreen] = useState("splash");
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [adminPass, setAdminPass] = useState("");
  const [adminErr, setAdminErr] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [recipientName, setRecipientName] = useState("عزیزم");
  const [recipientNameEs, setRecipientNameEs] = useState("Mi amor");
  const [vid1, setVid1] = useState("https://youtube.com/shorts/9-IyEJN9Glc");
  const [vid2, setVid2] = useState("https://youtube.com/shorts/fx1SwS1Dyl4");
  const [vid3, setVid3] = useState("https://youtu.be/N87x8yjpEZs");

  const t = T[lang || "fa"];
  const dir = lang === "es" ? "ltr" : "rtl";
  const TOTAL = 10;

  const advance = () => {
    setFading(true);
    setTimeout(() => {
      if (step >= TOTAL - 1) setScreen("final");
      else setStep(p => p + 1);
      setFading(false);
      setAnimKey(k => k + 1);
    }, 300);
  };

  const login = () => {
    if (adminPass === "admin") { setScreen("admin"); setShowLogin(false); setAdminPass(""); }
    else { setAdminErr(true); setTimeout(() => setAdminErr(false), 2000); }
  };

  const root = {
    fontFamily: "'DM Sans', sans-serif",
    background: C.bg, minHeight: "100dvh", color: C.text,
    position: "relative", overflow: "hidden",
  };

  const stepMeta = [
    { icon: "🔐", title: t.photoTitle },
    { icon: "🎬", title: t.videoTitle },
    { icon: "💭", title: t.q1of3 },
    { icon: "💭", title: t.q2of3 },
    { icon: "💭", title: t.q3of3 },
    { icon: "🎁", title: t.lockerTitle },
    { icon: "🎁", title: t.video2Title },
    { icon: "📞", title: t.callTitle },
    { icon: "⏳", title: t.waitTitle },
    { icon: "🎬", title: t.finalVideoTitle },
  ];

  /* ── SPLASH ── */
  if (screen === "splash") return (
    <div dir={dir} style={{ ...root, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1.4rem" }}>
      <style>{css}</style>
      <Blobs />
      <div className="au" style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 360, textAlign: "center" }}>
        <div className="fl" style={{ fontSize: 52, marginBottom: "1.4rem" }}>🎂</div>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2.2rem", fontWeight: 800, marginBottom: ".3rem" }}>
          {lang ? t.happyBirthday : "تولدت مبارک / ¡Feliz Cumpleaños!"}
        </h1>
        <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.4rem", fontWeight: 600, color: C.accent, marginBottom: "2rem" }}>
          {lang === "es" ? recipientNameEs : recipientName}
        </p>

        {/* Language selector */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 18, padding: "1.2rem", marginBottom: "1.4rem" }}>
          <p style={{ color: C.sub, fontSize: ".82rem", marginBottom: ".9rem" }}>
            زبانت رو انتخاب کن / Elige tu idioma:
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            {[["fa", "🇮🇷 فارسی"], ["es", "🇪🇸 Español"]].map(([l, label]) => (
              <button key={l} onClick={() => setLang(l)} style={{
                flex: 1, background: lang === l ? C.accent : C.bg2,
                border: `1.5px solid ${lang === l ? C.accent : C.border}`,
                borderRadius: 12, padding: "11px 8px",
                color: lang === l ? "#fff" : C.text,
                cursor: "pointer", fontSize: ".9rem", fontWeight: lang === l ? 700 : 400,
                transition: "all .2s",
              }}>{label}</button>
            ))}
          </div>
        </div>

        <PBtn onClick={() => lang && setScreen("play")} disabled={!lang}>
          {lang ? t.start : "شروع کن / Empezar ✦"}
        </PBtn>

        {/* Admin */}
        <div style={{ marginTop: "1.8rem" }}>
          <button onClick={() => setShowLogin(v => !v)}
            style={{ background: "none", border: "none", color: C.muted, fontSize: "1rem", cursor: "pointer" }}>⚙</button>
          {showLogin && (
            <div style={{ marginTop: ".7rem", display: "flex", gap: 8, justifyContent: "center" }}>
              <input type="password" placeholder="رمز ادمین" value={adminPass}
                onChange={e => setAdminPass(e.target.value)}
                onKeyDown={e => e.key === "Enter" && login()}
                style={{ background: C.bg2, border: `1px solid ${adminErr ? C.error : C.border}`, borderRadius: 10, padding: "9px 13px", color: C.text, fontSize: ".88rem", width: 150 }} />
              <button onClick={login} style={{ background: "transparent", border: `1px solid ${C.border}`, color: C.sub, borderRadius: 10, padding: "9px 16px", cursor: "pointer", fontSize: ".85rem" }}>
                ورود
              </button>
            </div>
          )}
          {adminErr && <p style={{ color: C.error, fontSize: ".78rem", marginTop: 6 }}>رمز اشتباهه</p>}
        </div>
      </div>
    </div>
  );

  /* ── ADMIN ── */
  if (screen === "admin") return (
    <div dir="rtl" style={{ ...root, overflowY: "auto" }}>
      <style>{css}</style>
      <Blobs />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 460, margin: "0 auto", padding: "1.8rem 1.2rem 4rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.8rem" }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}>ویرایش</h2>
          <button onClick={() => setScreen("splash")} style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 10, padding: "8px 18px", cursor: "pointer", fontSize: ".85rem", fontWeight: 600 }}>
            ذخیره ✓
          </button>
        </div>
        {[
          [recipientName, setRecipientName, "اسم (فارسی)"],
          [recipientNameEs, setRecipientNameEs, "Nombre (Español)"],
          [vid1, setVid1, "لینک ویدیو ۱ (یوتیوب)"],
          [vid2, setVid2, "لینک ویدیو ۲ (یوتیوب)"],
          [vid3, setVid3, "لینک ویدیو نهایی (یوتیوب)"],
        ].map(([val, set, lbl]) => (
          <div key={lbl} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.2rem", marginBottom: "1rem" }}>
            <label style={{ color: C.sub, fontSize: ".75rem", display: "block", marginBottom: 6 }}>{lbl}</label>
            <input value={val} onChange={e => set(e.target.value)}
              style={{ width: "100%", background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "9px 13px", color: C.text, fontSize: ".9rem", direction: "rtl" }} />
          </div>
        ))}
        <PBtn onClick={() => setScreen("splash")}>ذخیره و بازگشت</PBtn>
      </div>
    </div>
  );

  /* ── FINAL ── */
  const displayName = lang === "es" ? recipientNameEs : recipientName;
  const confettiItems = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 3}s`,
    dur: `${2.5 + Math.random() * 2.5}s`,
    color: ["#ff4f7b","#ffb347","#3ecf8e","#7b61ff","#fff","#ff6b6b","#ffd700","#00d2ff"][Math.floor(Math.random() * 8)],
    size: 6 + Math.random() * 8,
    shape: Math.random() > 0.5 ? "50%" : "0%",
    rotate: Math.random() * 360,
  }));

  if (screen === "final") return (
    <div dir={dir} style={{ ...root, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1.4rem", textAlign: "center", overflow: "hidden" }}>
      <style>{css}</style>

      {/* Confetti */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {confettiItems.map(p => (
          <div key={p.id} style={{
            position: "absolute",
            left: p.left, top: -20,
            width: p.size, height: p.size,
            background: p.color,
            borderRadius: p.shape,
            transform: `rotate(${p.rotate}deg)`,
            animation: `confettiFall ${p.dur} ${p.delay} ease-in infinite`,
          }} />
        ))}
      </div>

      {/* Fireworks blobs */}
      {[
        { top: "10%", left: "15%", color: "rgba(255,79,123,.6)", size: 120, dur: "1.8s", delay: "0s" },
        { top: "8%",  left: "75%", color: "rgba(255,179,71,.6)",  size: 100, dur: "2s",   delay: "0.4s" },
        { top: "20%", left: "50%", color: "rgba(123,97,255,.5)",  size: 140, dur: "1.6s", delay: "0.8s" },
        { top: "5%",  left: "40%", color: "rgba(62,207,142,.5)",  size: 90,  dur: "2.2s", delay: "0.2s" },
      ].map((fw, i) => (
        <div key={i} style={{
          position: "fixed",
          top: fw.top, left: fw.left,
          width: fw.size, height: fw.size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${fw.color} 0%, transparent 70%)`,
          animation: `firework ${fw.dur} ${fw.delay} ease-out infinite`,
          pointerEvents: "none", zIndex: 0,
        }} />
      ))}

      <div className="ap" style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 360 }}>
        <div style={{ fontSize: 72, marginBottom: "1rem", lineHeight: 1 }}>
          <span style={{ display: "inline-block", animation: "float 2s ease-in-out infinite" }}>🎂</span>
        </div>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2.4rem", fontWeight: 800, marginBottom: ".3rem", textShadow: "0 0 30px rgba(255,79,123,.5)" }}>
          {t.happyBirthday}
        </h1>
        <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.5rem", color: C.accent, fontWeight: 700, marginTop: ".4rem", textShadow: "0 0 20px rgba(255,79,123,.4)" }}>
          {displayName} 💝
        </p>
      </div>
    </div>
  );

  /* ── PLAY ── */
  const meta = stepMeta[step] || {};

  return (
    <div dir={dir} style={{ ...root, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.2rem 1.4rem", overflowY: "auto" }}>
      <style>{css}</style>
      <Blobs />

      {/* Progress */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, background: C.muted, zIndex: 50 }}>
        <div style={{
          height: "100%", width: `${((step + 1) / TOTAL) * 100}%`,
          background: `linear-gradient(90deg, ${C.accent}, ${C.amber})`,
          transition: "width .5s cubic-bezier(.22,1,.36,1)",
          boxShadow: `0 0 10px rgba(255,79,123,.4)`,
        }} />
      </div>
      <div style={{ position: "fixed", top: 14, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 50 }}>
        <span style={{ color: C.sub, fontSize: ".72rem", fontWeight: 500, letterSpacing: ".06em" }}>
          {step + 1} / {TOTAL}
        </span>
      </div>

      {/* Back button for testing */}
      {step > 0 && (
        <button onClick={() => { setStep(p => p - 1); setAnimKey(k => k + 1); }}
          style={{ position: "fixed", top: 10, right: 16, zIndex: 60, background: "transparent", border: `1px solid ${C.border}`, color: C.sub, borderRadius: 8, padding: "5px 12px", fontSize: ".75rem", cursor: "pointer" }}>
          ← برگشت
        </button>
      )}

      <div key={animKey} className="au" style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 380, paddingTop: "2.5rem", opacity: fading ? 0 : 1, transition: "opacity .28s" }}>

        {/* Icon badge */}
        <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
          <span style={{ display: "inline-block", fontSize: 40, background: C.card, border: `1px solid ${C.border}`, borderRadius: 18, padding: "12px 16px", boxShadow: `0 0 30px rgba(255,79,123,.15)` }}>
            {meta.icon}
          </span>
        </div>

        {/* Card */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 24, padding: "1.8rem 1.6rem", boxShadow: "0 20px 60px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)", marginBottom: "1rem" }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.45rem", fontWeight: 700, textAlign: "center", marginBottom: "1.2rem" }}>
            {meta.title}
          </h2>

          {step === 0 && <PhotoStep t={t} onNext={advance} />}
          {step === 1 && <VideoStep t={t} url={vid1} onNext={advance} btnText={t.videoContinue} />}
          {step === 2 && <QuizStep key="q0" t={t} quizIndex={0} onNext={advance} />}
          {step === 3 && <QuizStep key="q1" t={t} quizIndex={1} onNext={advance} />}
          {step === 4 && <QuizStep key="q2" t={t} quizIndex={2} onNext={advance} />}
          {step === 5 && <LockerStep t={t} onNext={advance} />}
          {step === 6 && <VideoStep t={t} url={vid2} onNext={advance} btnText={t.video2Continue} />}
          {step === 7 && (
            <div style={{ textAlign: "center" }}>
              <p style={{ color: C.sub, fontSize: "1rem", marginBottom: "1.4rem" }}>{t.callSub}</p>
              <div style={{ background: C.bg2, border: "1px solid rgba(255,79,123,.25)", borderRadius: 18, padding: "1.4rem", marginBottom: "1.4rem", boxShadow: "0 0 30px rgba(255,79,123,.08)" }}>
                <p style={{ color: C.sub, fontSize: ".82rem", marginBottom: ".6rem" }}>{t.callHint}</p>
                <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: C.accent }}>«arian es mi rey y nada mas»</p>
              </div>
              <PBtn onClick={advance}>{t.callContinue}</PBtn>
            </div>
          )}
          {step === 8 && (
            <div style={{ textAlign: "center" }}>
              <p style={{ color: "rgba(240,240,248,.8)", lineHeight: 2, fontSize: "1rem", marginBottom: "1.8rem" }}>
                {t.waitText}
              </p>
              <PBtn onClick={advance}>{t.waitBtn}</PBtn>
            </div>
          )}
          {step === 9 && <VideoStep t={t} url={vid3} onNext={null} btnText={null} />}
        </div>
      </div>
    </div>
  );
}
