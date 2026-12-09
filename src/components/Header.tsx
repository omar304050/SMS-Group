import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { logo } from "../assets"
import { container } from "../ui"

const links = [
  { id: "top", href: "/#top", label: "الرئيسية" },
  { id: "collections", href: "/#collections", label: "المجموعات" },
  { id: "about", href: "/#about", label: "من نحن" },
  { id: "contact", href: "/#contact", label: "تواصل" },
]

const PHONE = "01152243404"
const PHONE_INTL = "201152243404"

export function Header() {
  const location = useLocation()
  const onHome = location.pathname === "/"
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("top")

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.body.dataset.menu = "open"

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)

    return () => {
      document.body.style.overflow = previous
      delete document.body.dataset.menu
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  useEffect(() => {
    if (!onHome) {
      setActive("")
      return
    }
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [onHome, location.pathname])

  const overHero = onHome && !scrolled && !open
  const solid = !overHero

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        solid ? "border-line bg-sand/95 shadow-[0_1px_0_rgba(36,28,22,0.04)] backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className={`${container} flex min-h-[68px] items-center gap-3`}>
        <Link
          className="inline-flex shrink-0 items-center no-underline"
          to="/#top"
          aria-label="SMS — الصفحة الرئيسية"
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt="SMS" className="block h-9 w-auto rounded-md object-contain wide:h-10" />
        </Link>

        <nav className="mx-auto hidden items-center gap-1 wide:flex" aria-label="التنقل الرئيسي">
          {links.map((link) => {
            const isActive = onHome && active === link.id
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm no-underline transition-colors ${
                  overHero ? "text-cream/80 hover:bg-cream/10 hover:text-cream" : "text-muted hover:bg-ink/5 hover:text-ink"
                } ${isActive ? (overHero ? "text-cream" : "text-ink") : ""}`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-px h-px origin-center transition-transform duration-300 ${
                    overHero ? "bg-cream" : "bg-bronze"
                  } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                />
              </Link>
            )
          })}
        </nav>

        <div className="ms-auto flex items-center gap-2 wide:ms-0">
          <a
            className={`hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold no-underline transition-colors wide:inline-flex ${
              overHero ? "text-cream/80 hover:bg-cream/10 hover:text-cream" : "text-muted hover:bg-ink/5 hover:text-ink"
            }`}
            href={`tel:+${PHONE_INTL}`}
          >
            <PhoneIcon />
            {PHONE}
          </a>

          <Link
            className={`hidden min-h-9 items-center justify-center rounded-full px-4 text-xs font-semibold no-underline transition-colors wide:inline-flex ${
              overHero ? "bg-bronze/90 text-cream hover:bg-bronze" : "bg-bronze text-cream hover:bg-[#a57d54]"
            }`}
            to="/#contact"
          >
            احجز زيارة
          </Link>

          <button
            type="button"
            className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-full border transition-colors wide:hidden ${
              overHero ? "border-cream/35 text-cream hover:bg-cream/10" : "border-line text-ink hover:bg-ink/5"
            }`}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "إغلاق القائمة" : "فتح القائمة"}</span>
            <svg
              className="block size-5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      </header>

      {open ? (
        <div className="wide:hidden" id="site-menu">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="fixed inset-x-0 top-[69px] bottom-0 z-20 cursor-default bg-ink/30"
            onClick={() => setOpen(false)}
          />
          <div className="menu-sheet fixed inset-x-0 top-[69px] bottom-0 z-30 overflow-y-auto bg-sand pb-8">
            <nav className="mx-auto w-[min(34rem,calc(100%-2rem))] pt-1" aria-label="قائمة التنقل">
              <ul className="m-0 list-none p-0">
                {links.map((link, index) => (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      to={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 py-4 no-underline"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[0.62rem] font-semibold tracking-[0.22em] text-bronze">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[1.3rem] font-semibold leading-none text-ink">{link.label}</span>
                      </span>
                      <span aria-hidden="true" className="text-base text-bronze">
                        ←
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto w-[min(34rem,calc(100%-2rem))]">
              <div className="mt-6 rounded-[18px] border border-line bg-card p-4">
                <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-bronze">تواصل مباشر</p>
                <a
                  className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-3 py-2.5 no-underline"
                  href={`tel:+${PHONE_INTL}`}
                >
                  <span className="text-sm font-semibold text-ink">{PHONE}</span>
                  <span className="flex items-center gap-2 text-xs text-muted">
                    اتصل بينا
                    <PhoneIcon />
                  </span>
                </a>
                <a
                  className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-2.5 no-underline"
                  href={`https://wa.me/${PHONE_INTL}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="text-sm font-semibold text-ink">واتساب</span>
                  <span className="text-xs text-muted">رد سريع</span>
                </a>
                <Link
                  to="/#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex min-h-10 items-center justify-center rounded-xl bg-bronze text-sm font-semibold text-cream no-underline"
                >
                  احجز زيارة للمعرض
                </Link>
              </div>
              <p className="mt-5 text-center text-[0.7rem] tracking-[0.16em] text-muted">SMS — مساحتك.. رسالتنا.</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

function PhoneIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5h2.2l1.5 3.6-1.9 1.3a11 11 0 0 0 5.3 5.3l1.3-1.9 3.6 1.5v2.2a2.5 2.5 0 0 1-2.7 2.5A15.5 15.5 0 0 1 4 6.2 2.5 2.5 0 0 1 6.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
