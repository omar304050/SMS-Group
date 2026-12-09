import { useEffect, useRef } from "react"
import { container, eyebrow, title } from "../ui"

export function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void video.play().catch(() => {})
          } else {
            video.pause()
          }
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-10" id="film">
      <div className={`${container} grid items-center gap-6 wide:grid-cols-[1fr_300px] wide:gap-10`}>
        <div className="max-w-[34rem]">
          <p className={eyebrow}>BRAND FILM</p>
          <h2 className={title}>SMS GROUP — الفيديو التعريفي.</h2>
          <p className="mt-3 text-sm leading-[1.75] text-muted">
            25 ثانية تعرّفك على الشركة وهوية علامتها. الفيديو يشتغل من غير صوت، وتقدر تشغّله بالصوت من
            الزرار.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[260px] wide:max-w-none">
          <div className="overflow-hidden rounded-[18px] border border-line bg-[#12100e] shadow-[0_10px_28px_rgba(70,48,28,0.14)]">
            <video
              ref={videoRef}
              className="block aspect-[9/16] w-full object-cover"
              src="/sms-group-promo.mp4"
              poster="/sms-group-promo-poster.jpg"
              aria-label="فيديو تعريفي عن SMS GROUP"
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
