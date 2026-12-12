import Image from "next/image";
import { site } from "@/content/site";
import { SazStrings } from "@/components/SazStrings";
import { EventsList } from "@/components/EventsList";
import { Marquee, RollLink, SectionLabel, Star, Sticker } from "@/components/ui";
import { safeFetch } from "@/sanity/client";
import { EVENTS_QUERY, type Event } from "@/sanity/queries";

export const revalidate = 60;

export default async function HomePage() {
  const events = await safeFetch<Event[]>(EVENTS_QUERY, []);
  const upcoming = events.filter((e) => new Date(e.date) >= new Date(Date.now() - 864e5));

  return (
    <>
      <Header />

      <main id="top">
        {/* ───────────── HERO ───────────── */}
        <section className="hero">
          <h1 className="display hero__title">
            <span className="hero__line">Electro</span>
            <span className="hero__line hero__line--2">Kebab</span>
          </h1>

          <div className="hero__body">
            <figure className="frame">
              <div className="frame__bar">
                <span>{site.hero.frameLabel[0]}</span>
                <span className="frame__dot" />
                <span>{site.hero.frameLabel[1]}</span>
              </div>
              <div className="frame__img">
                <Image
                  src={site.hero.photo.src}
                  alt={site.hero.photo.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 760px"
                />
              </div>
              <div className="frame__bar frame__bar--bottom">
                <span>{site.artist}</span>
                <span>EK · 01</span>
              </div>
            </figure>

            <Sticker text="Taste my kebab" className="hero__sticker">
              <Star className="star star--lg" />
            </Sticker>

            <div className="hero__intro">
              <p className="hero__name">{site.artist}</p>
              <p className="hero__tagline">{site.tagline}</p>
              <p className="hero__text">{site.hero.intro}</p>
              <a href="#jam" className="btn btn--primary">
                Let&apos;s jam <Arrow />
              </a>
            </div>
          </div>
        </section>

        <Marquee items={site.marquee} className="marquee--band" />

        {/* ───────────── ABOUT ───────────── */}
        <section className="section about" id="about">
          <div className="container about__grid">
            <div>
              <SectionLabel>Who&apos;s cooking</SectionLabel>
              <h2 className="display display--md">{site.about.heading}</h2>
              <ul className="chips">
                {site.about.instruments.map((i) => (
                  <li key={i} className="chip">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="about__copy">
              {site.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <blockquote className="quote">
                <p>“{site.about.quote}”</p>
                <cite>— {site.artist}</cite>
              </blockquote>
            </div>
          </div>
        </section>

        {/* ───────────── STAGES / WORKS ───────────── */}
        <section className="section stages" id="stages">
          <div className="container">
            <SectionLabel>Where he&apos;s played</SectionLabel>
            <h2 className="display display--lg">Stages</h2>

            <div className="stages__list">
              {site.stages.map((s, i) => (
                <article key={s.title} className={`stage ${i % 2 ? "stage--flip" : ""}`}>
                  <div className="stage__media">
                    <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(max-width: 900px) 92vw, 46vw" />
                    <span className="stage__kind">{s.kind}</span>
                  </div>
                  <div className="stage__body">
                    <p className="stage__meta">{s.meta}</p>
                    <h3 className="stage__title">{s.title}</h3>
                    <p className="stage__text">{s.text}</p>
                    {s.quote && <p className="stage__quote">“{s.quote}”</p>}
                    {s.places && (
                      <ul className="stage__places">
                        {s.places.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                    {s.links && (
                      <ul className="stage__links">
                        {s.links.map((l) => (
                          <li key={l.href}>
                            <span className="arrow-glyph">→</span>
                            <RollLink href={l.href} external>
                              {l.label}
                            </RollLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {upcoming.length > 0 && (
              <div className="shows" id="shows">
                <h3 className="display display--sm">Upcoming shows</h3>
                <EventsList events={upcoming} />
              </div>
            )}
          </div>
        </section>

        {/* ───────────── WATCH ───────────── */}
        <section className="section watch" id="watch">
          <div className="container">
            <div className="watch__head">
              <div>
                <SectionLabel>Press play</SectionLabel>
                <h2 className="display display--lg">Watch</h2>
              </div>
              <a href={site.links.youtube} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                YouTube channel <Arrow />
              </a>
            </div>

            <div className="video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${site.watch.featuredId}?rel=0`}
                title={site.watch.featuredTitle}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="video__caption">{site.watch.featuredTitle}</p>

            <ul className="thumbs">
              {site.watch.more.map((v) => (
                <li key={v.id}>
                  <a
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="thumb"
                  >
                    <span className="thumb__img">
                      <Image
                        src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 46vw, 23vw"
                      />
                      <span className="thumb__play" aria-hidden="true">
                        ▶
                      </span>
                    </span>
                    <span className="thumb__title">{v.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── GALLERY ───────────── */}
        <section className="section gallery" id="gallery">
          <div className="container">
            <SectionLabel>On the road</SectionLabel>
            <h2 className="display display--lg">Gallery</h2>
            <ul className="gallery__grid">
              {site.gallery.map((g, i) => (
                <li key={i} className={`gallery__item gallery__item--${(i % 6) + 1}`}>
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 92vw, 33vw" />
                  {g.caption && <span className="gallery__cap">{g.caption}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── PRESS ───────────── */}
        <section className="press" aria-label="Press">
          <div className="container press__row">
            <span className="press__label">As seen in</span>
            {site.press.map((p) =>
              p.href ? (
                <RollLink key={p.label} href={p.href} external className="press__item">
                  {p.label}
                </RollLink>
              ) : (
                <span key={p.label} className="press__item">
                  {p.label}
                </span>
              )
            )}
          </div>
        </section>

        {/* ───────────── LET'S JAM (CTA + strings) ───────────── */}
        <section className="jam" id="jam">
          <SazStrings className="jam__strings" />
          <div className="jam__content">
            <p className="jam__sub">{site.jam.sub}</p>
            <h2 className="display display--xl jam__title">{site.jam.heading}</h2>
            <p className="jam__text">{site.jam.text}</p>
            <div className="jam__actions">
              {site.links.email && (
                <a href={`mailto:${site.links.email}`} className="btn btn--primary">
                  Email me <Arrow />
                </a>
              )}
              <a
                href={site.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${site.links.email ? "btn--ghost" : "btn--primary"}`}
              >
                Message on Instagram <Arrow />
              </a>
              <a href={site.links.youtube} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                YouTube <Arrow />
              </a>
            </div>
            <p className="jam__hint jam__hint--mouse">↕ Run your cursor across the strings</p>
            <p className="jam__hint jam__hint--touch">Tap the strings to play</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="header">
      <a href="#top" className="header__logo" aria-label="Electrokebab — back to top">
        Electrokebab
      </a>
      <nav className="header__nav" aria-label="Sections">
        <RollLink href="#about">About</RollLink>
        <RollLink href="#stages">Stages</RollLink>
        <RollLink href="#watch">Watch</RollLink>
        <RollLink href="#gallery">Gallery</RollLink>
      </nav>
      <div className="header__right">
        <nav className="header__social" aria-label="Social">
          <RollLink href={site.links.instagram} external>
            Insta
          </RollLink>
          <span aria-hidden="true">•</span>
          <RollLink href={site.links.youtube} external>
            YouTube
          </RollLink>
        </nav>
        <a href="#jam" className="pill">
          Let&apos;s jam
        </a>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <Marquee items={["Taste my kebab", "Let's jam", "Taste my kebab", "Electric saz"]} className="marquee--footer" reverse />
      <div className="container footer__row">
        <span className="footer__logo">Electrokebab</span>
        <nav className="footer__links" aria-label="Footer">
          <RollLink href={site.links.youtube} external>
            YouTube
          </RollLink>
          <span aria-hidden="true">•</span>
          <RollLink href={site.links.instagram} external>
            Instagram
          </RollLink>
          <span aria-hidden="true">•</span>
          <RollLink href="#jam">Let&apos;s jam</RollLink>
        </nav>
        <span className="footer__copy">
          © {year} {site.artist}
        </span>
      </div>
    </footer>
  );
}

function Arrow() {
  return (
    <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
