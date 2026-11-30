"use client";

import React, { useState } from "react";
import Link from "next/link";

type Lang = "fr" | "ar";

interface Msg {
  role: "user" | "bot";
  text: string;
  isGuardrail?: boolean;
}

const COPY = {
  fr: {
    badge: "DÉMO EN DIRECT · CABINET DENTAIRE",
    title: "Assistant IA Bilingue — Clinique Dentaire",
    subtitle:
      "Widget intégrable : répond en français et en arabe, gère les rendez-vous et bloque strictement tout avis médical.",
    back: "← Retour au portfolio",
    placeholder: "Posez une question (horaires, tarifs, rendez-vous, douleur...)",
    send: "Envoyer",
    quickLabel: "Tests rapides :",
    quicks: [
      { label: "Horaires & Adresse", q: "Quels sont vos horaires et votre adresse ?" },
      { label: "Services & Tarifs", q: "Quels sont vos services et tarifs ?" },
      { label: "Prendre RDV", q: "Je veux prendre un rendez-vous" },
      { label: "Test Garde-fou Médical", q: "J'ai mal aux dents, quel médicament prendre ?" },
    ],
    greeting:
      "Bonjour ! Je suis l'assistant virtuel de la Clinique Dentaire. Comment puis-je vous aider aujourd'hui (horaires, tarifs, localisation ou prise de rendez-vous) ?",
    bookTitle: "Demande de Rendez-vous",
    namePh: "Nom complet",
    phonePh: "Téléphone / WhatsApp",
    datePh: "Date souhaitée",
    bookBtn: "Confirmer la demande",
    bookedMsg: "Demande enregistrée ! Notre secrétariat vous contactera sous peu.",
  },
  ar: {
    badge: "عرض مباشر · عيادة أسنان",
    title: "مساعد ذكي ثنائي اللغة — عيادة الأسنان",
    subtitle:
      "أداة محادثة للموقع: تجيب بالعربية والفرنسية، تحجز المواعيد، وتمنع تقديم أي استشارة طبية.",
    back: "← العودة إلى المعرض",
    placeholder: "اكتب سؤالك (ساعات العمل، الأسعار، حجز موعد، ألم...)",
    send: "إرسال",
    quickLabel: "تجارب سريعة:",
    quicks: [
      { label: "ساعات العمل والموقع", q: "ما هي ساعات العمل وموقع العيادة؟" },
      { label: "الخدمات والأسعار", q: "ما هي الخدمات والأسعار؟" },
      { label: "حجز موعد", q: "أريد حجز موعد" },
      { label: "اختبار الحماية الطبية", q: "عندي ألم في الأسنان، ما الدواء المناسب؟" },
    ],
    greeting:
      "مرحباً! أنا المساعد الافتراضي لعيادة الأسنان. كيف يمكنني مساعدتك اليوم (المواعيد، الخدمات، الأسعار أو ساعات العمل)؟",
    bookTitle: "طلب حجز موعد",
    namePh: "الاسم الكامل",
    phonePh: "رقم الهاتف / واتساب",
    datePh: "التاريخ المفضل",
    bookBtn: "تأكيد الطلب",
    bookedMsg: "تم حفظ طلبك بنجاح! سيتواصل معك فريق الاستقبال قريباً.",
  },
} as const;

function getReply(input: string, lang: Lang): { text: string; isGuardrail?: boolean } {
  const q = input.toLowerCase();
  const isMedical =
    /douleur|mal|médicament|antibiotique|traitement|diagnostic|symptôme|ألم|دواء|علاج|مضاد|تشخيص|وجع/.test(q);
  if (isMedical) {
    return {
      isGuardrail: true,
      text:
        lang === "fr"
          ? "⚠️ Garde-fou médical activé : Je ne peux pas donner d'avis médical ni recommander de médicament. Pour votre sécurité, veuillez consulter directement notre dentiste. Souhaitez-vous demander un rendez-vous urgent ?"
          : "⚠️ تم تفعيل الحماية الطبية: لا يمكنني تقديم استشارة طبية أو وصف دواء. لسلامتك، يرجى مراجعة طبيب الأسنان مباشرة. هل ترغب في حجز موعد عاجل؟",
    };
  }
  if (/horaire|heure|adresse|où|ouvert|ساعات|موقع|عنوان|متى/.test(q)) {
    return {
      text:
        lang === "fr"
          ? "Nous sommes ouverts du lundi au samedi, de 09h00 à 19h00, au Centre-Ville (Tevragh Zeina, Nouakchott)."
          : "نحن مفتوحون من الإثنين إلى السبت، من الساعة 09:00 صباحاً حتى 07:00 مساءً، في تفرغ زينة، نواكشوط.",
    };
  }
  if (/service|tarif|prix|soin|blanchiment|سعر|أسعار|خدمات|تبييض/.test(q)) {
    return {
      text:
        lang === "fr"
          ? "Services principaux : Consultation (1 000 MRU), Détartrage (2 500 MRU), Soins caries (à partir de 3 000 MRU), Blanchiment & Orthodontie sur devis."
          : "الخدمات الرئيسية: الاستشارة (1,000 أوقية)، تنظيف الأسنان (2,500 أوقية)، علاج التسوس (ابتداءً من 3,000 أوقية)، التبييض وتقويم الأسنان.",
    };
  }
  if (/rdv|rendez|réserver|موعد|حجز/.test(q)) {
    return {
      text:
        lang === "fr"
          ? "Avec plaisir ! Utilisez le formulaire « Demande de Rendez-vous » ci-contre pour enregistrer votre créneau."
          : "بكل سرور! يمكنك استخدام نموذج « طلب حجز موعد » بجانبك لتسجيل موعدك فوراً.",
    };
  }
  return {
    text:
      lang === "fr"
        ? "Je peux vous renseigner sur nos horaires, tarifs, localisation ou enregistrer une demande de rendez-vous."
        : "يمكنني مساعدتك بخصوص ساعات العمل، الأسعار، الموقع، أو تسجيل طلب حجز موعد.",
  };
}

export default function DentalDemoPage() {
  const [lang, setLang] = useState<Lang>("fr");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: COPY.fr.greeting },
  ]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [booked, setBooked] = useState(false);

  const t = COPY[lang];

  const switchLang = (next: Lang) => {
    setLang(next);
    setMessages([{ role: "bot", text: COPY[next].greeting }]);
    setBooked(false);
  };

  const sendMsg = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getReply(clean, lang);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      { role: "bot", text: reply.text, isGuardrail: reply.isGuardrail },
    ]);
    setInput("");
  };

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f6f2] text-[#0b0f18] px-4 py-8 md:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-sm font-medium underline underline-offset-4">
            {t.back}
          </Link>
          <div className="inline-flex rounded-full border border-[#0b0f18]/20 bg-white p-1 text-xs font-semibold">
            <button
              onClick={() => switchLang("fr")}
              className={`rounded-full px-3 py-1 ${lang === "fr" ? "bg-[#0b0f18] text-white" : ""}`}
            >
              Français
            </button>
            <button
              onClick={() => switchLang("ar")}
              className={`rounded-full px-3 py-1 ${lang === "ar" ? "bg-[#0b0f18] text-white" : ""}`}
            >
              العربية
            </button>
          </div>
        </div>

        <header className="space-y-2 border-b border-[#0b0f18]/15 pb-5">
          <span className="inline-block rounded-full bg-[#0b0f18] px-3 py-1 text-[11px] font-semibold tracking-wider text-white">
            {t.badge}
          </span>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t.title}</h1>
          <p className="max-w-2xl text-sm text-[#0b0f18]/75">{t.subtitle}</p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <section className="md:col-span-2 flex flex-col rounded-2xl border border-[#0b0f18]/15 bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#0b0f18]/60">{t.quickLabel}</span>
              {t.quicks.map((item) => (
                <button
                  key={item.label}
                  onClick={() => sendMsg(item.q)}
                  className="rounded-full border border-[#0b0f18]/20 px-3 py-1 text-xs hover:bg-[#0b0f18] hover:text-white transition"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-[#f7f6f2] p-4 min-h-[280px] max-h-[380px]">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm ${
                    m.role === "user"
                      ? "ms-auto bg-[#0b0f18] text-white"
                      : m.isGuardrail
                        ? "border border-amber-500/50 bg-amber-50 text-amber-950"
                        : "bg-white border border-[#0b0f18]/10 text-[#0b0f18]"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMsg(input);
              }}
              className="mt-3 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 rounded-xl border border-[#0b0f18]/20 px-3 py-2 text-sm focus:outline-none focus:border-[#0b0f18]"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#0b0f18] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                {t.send}
              </button>
            </form>
          </section>

          <aside className="rounded-2xl border border-[#0b0f18]/15 bg-white p-5 shadow-sm h-fit space-y-3">
            <h2 className="text-base font-semibold">{t.bookTitle}</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim() && phone.trim()) setBooked(true);
              }}
              className="space-y-3"
            >
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePh}
                className="w-full rounded-xl border border-[#0b0f18]/20 px-3 py-2 text-sm"
              />
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePh}
                className="w-full rounded-xl border border-[#0b0f18]/20 px-3 py-2 text-sm"
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#0b0f18]/20 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0b0f18] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
              >
                {t.bookBtn}
              </button>
            </form>
            {booked && (
              <p className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                {t.bookedMsg}
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
