import { useEffect, useRef } from 'react'

// Self-hosted, H.264-compressed versions of the source GIFs (~0.9 MB total
// vs ~110 MB as GIFs). Files live in /public/marquee.
const ROW_1 = ['m01', 'm02', 'm03', 'm04', 'm05', 'm06']
const ROW_2 = ['m07', 'm08', 'm09', 'm10', 'm11', 'm12']

const TILE_W = 420
const TILE_H = 270

function Tile({ name }: { name: string }) {
  return (
    <div
      className="rounded-2xl shrink-0 overflow-hidden bg-white/5"
      style={{
        width: TILE_W,
        height: TILE_H,
        contentVisibility: 'auto',
        containIntrinsicSize: `${TILE_W}px ${TILE_H}px`,
      }}
    >
      <video
        src={`/marquee/${name}.mp4`}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let frame = 0
    const update = () => {
      frame = 0
      const offset =
        (window.scrollY - section.offsetTop + window.innerHeight) * 0.3
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const row1 = [...ROW_1, ...ROW_1]
  const row2 = [...ROW_2, ...ROW_2]

  return (
    <section
      ref={sectionRef}
      className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
      style={{ background: '#0C0C0C' }}
    >
      <div className="flex flex-col gap-3">
        <div
          ref={row1Ref}
          className="flex gap-3"
          style={{ willChange: 'transform' }}
        >
          {row1.map((name, i) => (
            <Tile key={`r1-${i}`} name={name} />
          ))}
        </div>
        <div
          ref={row2Ref}
          className="flex gap-3"
          style={{ willChange: 'transform' }}
        >
          {row2.map((name, i) => (
            <Tile key={`r2-${i}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  )
}
