'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function GsapMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      gsap.set('body', { autoAlpha: 1 })
      return
    }

    const context = gsap.context(() => {
      gsap.set('body', { autoAlpha: 1 })

      gsap.fromTo(
        'main',
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      )

      gsap.from('[data-motion="hero"] > *', {
        autoAlpha: 0,
        y: 32,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15
      })

      gsap.utils.toArray<HTMLElement>('main > section').forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true
            }
          }
        )
      })

      gsap.utils
        .toArray<HTMLElement>('article, [data-motion-card], main .rounded-lg')
        .forEach((card) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 28, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true
              }
            }
          )
        })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        gsap.to(element, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        })
      })
    })

    return () => context.revert()
  }, [])

  return null
}
