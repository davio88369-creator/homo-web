const menuButton = document.querySelector('[data-menu-button]')
const siteNav = document.querySelector('[data-site-nav]')
const topButton = document.querySelector('[data-top-button]')
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const desktopScrollQuery = window.matchMedia('(min-width: 761px)')

let lenisInstance = null

const syncLenis = () => {
  const shouldEnableLenis = desktopScrollQuery.matches && !reducedMotionQuery.matches

  if (shouldEnableLenis && !lenisInstance && typeof window.Lenis === 'function') {
    lenisInstance = new window.Lenis({
      autoRaf: true,
      duration: 0.8,
      smoothWheel: true,
      syncTouch: false,
    })
    window.hemaoLenis = lenisInstance
    return
  }

  if (!shouldEnableLenis && lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
    window.hemaoLenis = null
  }
}

desktopScrollQuery.addEventListener('change', syncLenis)
reducedMotionQuery.addEventListener('change', syncLenis)
syncLenis()

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open')
    menuButton.setAttribute('aria-expanded', String(isOpen))
  })
}

if (topButton) {
  const toggleTopButton = () => {
    topButton.classList.toggle('is-visible', window.scrollY > 360)
  }

  topButton.addEventListener('click', () => {
    if (window.hemaoLenis) {
      window.hemaoLenis.scrollTo(0, { duration: 0.8 })
      return
    }

    window.scrollTo({
      top: 0,
      behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
    })
  })

  window.addEventListener('scroll', toggleTopButton, { passive: true })
  toggleTopButton()
}

const siteHeader = document.querySelector('.site-header')

if (siteHeader) {
  const toggleHeaderShadow = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 8)
  }

  window.addEventListener('scroll', toggleHeaderShadow, { passive: true })
  toggleHeaderShadow()
}

const revealTargets = document.querySelectorAll('[data-reveal]')

if (revealTargets.length) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'))
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    revealTargets.forEach((el) => revealObserver.observe(el))
  }
}

const lightbox = document.querySelector('[data-lightbox]')

if (lightbox) {
  const lightboxImage = lightbox.querySelector('[data-lightbox-image]')
  const lightboxCloseButton = lightbox.querySelector('[data-lightbox-close]')
  const lightboxTriggers = document.querySelectorAll('[data-lightbox-src]')
  let lastFocusedTrigger = null

  const openLightbox = (trigger) => {
    lastFocusedTrigger = trigger
    lightboxImage.src = trigger.dataset.lightboxSrc
    lightboxImage.alt = trigger.dataset.lightboxAlt || ''
    lightbox.hidden = false
    document.body.style.overflow = 'hidden'
    window.hemaoLenis?.stop()
    lightboxCloseButton.focus()
  }

  const closeLightbox = () => {
    lightbox.hidden = true
    lightboxImage.src = ''
    document.body.style.overflow = ''
    window.hemaoLenis?.start()
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus()
    }
  }

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger))
  })

  lightboxCloseButton.addEventListener('click', closeLightbox)

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox()
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox()
    }
  })
}
