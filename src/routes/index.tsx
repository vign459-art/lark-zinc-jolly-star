import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

type Lang = "hy" | "ru" | "en";

const copy = {
  hy: {
    title: "Սուրեն Բարբեր — ամրագրում և կապ",
    city: "Երևան · Հայաստան",
    eyebrow: "Տղամարդու սանրվածք · Ոճ",
    name: "Սուրեն Բարբեր",
    mono: "ՍԲ",
    subtitle: "Քո ոճն սկսվում է այստեղ",
    links: "Կապ և դիտում",
    book: "Առցանց ամրագրում",
    bookSub: "Ընտրիր օրն ու հարմար ժամը",
    tiktok: "Տեսանյութեր, աշխատանքներ և ընթացք",
    ig: "Լուսանկարներ, արդյունքներ և նորություններ",
    visit: "Սպասում ենք քեզ",
    where: "Որտեղ մեզ գտնել",
    address: "Երևան, Արգիշտի 7/4",
    directions: "Կառուցել երթուղի",
    footer: "Կտեսնվենք աթոռին",
  },
  ru: {
    title: "Сурен Барбер — запись и контакты",
    city: "Yerevan · Armenia",
    eyebrow: "Мужская стрижка · Стиль",
    name: "Сурен Барбер",
    mono: "СБ",
    subtitle: "Твой стиль начинается здесь",
    links: "Связаться и посмотреть",
    book: "Онлайн-запись",
    bookSub: "Выбрать дату и удобное время",
    tiktok: "Видео, работы и процесс",
    ig: "Фото, результаты и новости",
    visit: "Ждём тебя",
    where: "Где нас найти",
    address: "Ереван, Аргишти 7/4",
    directions: "Построить маршрут",
    footer: "До встречи в кресле",
  },
  en: {
    title: "Suren Barber — booking & contact",
    city: "Yerevan · Armenia",
    eyebrow: "Barbering · Personal style",
    name: "Suren Barber",
    mono: "SB",
    subtitle: "Your style starts here",
    links: "Connect & follow",
    book: "Book an appointment",
    bookSub: "Choose your date and time",
    tiktok: "Videos, cuts and behind the scenes",
    ig: "Photos, fresh cuts and updates",
    visit: "Come visit",
    where: "Find us here",
    address: "7/4 Argishti St, Yerevan",
    directions: "Get directions",
    footer: "See you in the chair",
  },
} as const;

function OutIcon() {
  return (
    <svg className="out" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function Pole({ side }: { side: "left" | "right" }) {
  return (
    <div className={`pole-dock pole-${side}`} aria-hidden="true">
      <div className="pole">
        <div className="pole-cap" />
        <div className="pole-glass">
          <div className="pole-stripes" />
          <div className="pole-sheen" />
        </div>
        <div className="pole-cap bottom" />
      </div>
    </div>
  );
}

function Home() {
  const [lang, setLang] = useState<Lang>("ru");

  useEffect(() => {
    const langs = [...(navigator.languages || []), navigator.language || ""];
    const code = langs.map((item) => item.toLowerCase());
    const lang: Lang = code.some((item) => item.startsWith("hy"))
      ? "hy"
      : code.some((item) => item.startsWith("ru"))
        ? "ru"
        : "en";
    setLang(lang);
  }, []);

  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
  }, [lang, t.title]);

  return (
    <main className="page">
      <Pole side="left" />
      <Pole side="right" />
      <div className="topline">
        <span>{t.city}</span>
      </div>

      <header className="hero">
        <div className="monogram" aria-hidden="true">{t.mono}</div>
        <div className="name-stage">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.name}</h1>
          <p className="subtitle">{t.subtitle}</p>
        </div>
        <div className="ornament" aria-hidden="true">
          <span>✦</span>
        </div>
      </header>

      <section aria-labelledby="links-heading">
        <h2 className="section-label" id="links-heading">{t.links}</h2>
        <nav className="links" aria-label="Social links">
          <a className="link primary" href="https://dikidi.ru/1909337" target="_blank" rel="noopener">
            <span className="link-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M8 3v4M16 3v4M3 10h18" />
              </svg>
            </span>
            <span className="link-copy">
              <strong>{t.book}</strong>
              <small>{t.bookSub}</small>
            </span>
            <OutIcon />
          </a>
          <a className="link" href="https://www.tiktok.com/@suurr_barber?_r=1&_t=ZS-9BqHe2sJg9q" target="_blank" rel="noopener">
            <span className="link-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3v11.2a4.2 4.2 0 1 1-4-4.2" />
                <path d="M14 3c.5 3.1 2.2 4.8 5 5" />
              </svg>
            </span>
            <span className="link-copy">
              <strong>TikTok</strong>
              <small>{t.tiktok}</small>
            </span>
            <OutIcon />
          </a>
          <a className="link" href="https://www.instagram.com/mxllnote?lqvp=MXAyd3Jwa3ZkNnhyYw%3D%3D&utm_source=qr" target="_blank" rel="noopener">
            <span className="link-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" />
              </svg>
            </span>
            <span className="link-copy">
              <strong>Instagram</strong>
              <small>{t.ig}</small>
            </span>
            <OutIcon />
          </a>
        </nav>
      </section>

      <section aria-labelledby="location-title">
        <h2 className="section-label">{t.visit}</h2>
        <div className="location-card">
          <div className="location-head">
            <h3 className="location-title" id="location-title">{t.where}</h3>
            <p className="address">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>EGDA salon · {t.address}</span>
            </p>
          </div>
          <div className="map-wrap">
            <iframe
              title="EGDA salon — Yerevan, Argishti 7/4"
              src="https://www.google.com/maps?q=EGDA%20salon%2C%20Argishti%207%2F4%2C%20Yerevan%2C%20Armenia&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="location-foot">
            <a
              className="map-button"
              href="https://www.google.com/maps/search/?api=1&query=EGDA%20salon%2C%20Argishti%207%2F4%2C%20Yerevan%2C%20Armenia"
              target="_blank"
              rel="noopener"
            >
              <span>{t.directions}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <footer>{t.footer}</footer>
    </main>
  );
}
