import { useEffect } from 'react'
import { EMAIL } from '../data'

export default function CookiePolicyPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleBack = (e) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate('#top')
    } else {
      window.location.hash = '#top'
    }
  }

  return (
    <article className="policy-page">
      {/* Dark Ambient Studio Hero Banner */}
      <header className="policy-hero" data-theme="dark">
        <div className="policy-hero__container">
          <a
            href="#top"
            onClick={handleBack}
            className="policy-hero__back"
          >
            ← Back to home
          </a>
          <h1 className="policy-hero__title">
            Cookie <span className="policy-hero__title-accent">Policy</span>
          </h1>
          <p className="policy-hero__meta">
            NailedItBro &nbsp;·&nbsp; Effective date: December 2, 2026
          </p>
        </div>
      </header>

      {/* Clean, Simple, Breathable Editorial Content (Beige Background) */}
      <main className="policy-content" data-theme="light">
        <div className="policy-content__container">
          {/* Introductory Lead */}
          <p className="policy-lead">
            This Cookie Policy explains what cookies and similar technologies are used when you visit <a href="https://naileditbro.com" className="policy-link">naileditbro.com</a>, operated by NailedItBro (&quot;we&quot;, &quot;us&quot;), a remote-first digital product studio based in Maharashtra, India. It should be read alongside our <a href="#privacy" onClick={(e) => { e.preventDefault(); onNavigate ? onNavigate('#privacy') : (window.location.hash = '#privacy'); }} className="policy-link">Privacy Policy</a>.
          </p>

          <div className="policy-sections">
            {/* 1. What are cookies? */}
            <section className="policy-item">
              <h2 className="policy-heading">1. What are cookies?</h2>
              <p>
                Cookies are small text files that a website or its hosting provider can store on your browser when you visit a page. Similar browser technologies include local storage and session storage.
              </p>
            </section>

            {/* 2. What we actually use (and do not use) */}
            <section className="policy-item">
              <h2 className="policy-heading">2. What cookies we actually use</h2>
              <p>
                <strong>We do not use analytics cookies, advertising pixels or cross-site tracking cookies.</strong> Specifically, we do not load Google Analytics, Meta Pixel, LinkedIn Insight Tag or behavioral ad trackers on this website.
              </p>
              <ul className="policy-list">
                <li>
                  <strong>Strictly necessary hosting &amp; security:</strong> Our website is hosted on Vercel. Standard technical request data (such as your IP address, browser type and requested URL) and any strictly necessary edge/security cookies handled by the hosting infrastructure are used solely to deliver the site reliably, load assets and protect against abuse or automated attacks.
                </li>
                <li>
                  <strong>No tracking or profiling:</strong> We do not drop persistent marketing or analytics cookies on your device, and we do not track your browsing across other websites.
                </li>
              </ul>
              <p className="policy-note">
                Because we use only strictly necessary infrastructure to serve the website and do not run non-essential analytics or marketing cookies, no cookie consent banner is required. If we ever add optional analytics or marketing tools in the future, we will update this policy and ask for your consent before loading them where required by law.
              </p>
            </section>

            {/* 3. External assets and outbound links */}
            <section className="policy-item">
              <h2 className="policy-heading">3. External assets &amp; outbound links</h2>
              <p>
                To display typography and 3D visuals, the website loads static assets from external CDNs (Google Fonts, Fontshare and Google&apos;s model-viewer CDN). Those requests transmit standard browser headers needed to fetch the files.
              </p>
              <p>
                Our website also links to external sites—such as LinkedIn, Instagram, Facebook, WhatsApp and live client project demos. When you click an external link, you leave our site and the destination platform&apos;s own cookie and privacy policies apply.
              </p>
            </section>

            {/* 4. Managing cookies in your browser */}
            <section className="policy-item">
              <h2 className="policy-heading">4. Managing cookies in your browser</h2>
              <p>You can control or clear cookies and site data at any time through your device or browser:</p>
              <ul className="policy-list">
                <li>
                  <strong>In your browser:</strong> Most browsers let you view, block or delete cookies and site storage in their privacy settings. Blocking strictly necessary network/security features may affect how some sites load.
                </li>
                <li>
                  <strong>On your device:</strong> Your phone, tablet or browser privacy settings also let you limit third-party storage or send Global Privacy Control (GPC) signals.
                </li>
              </ul>
            </section>

            {/* 5. Personal information */}
            <section className="policy-item">
              <h2 className="policy-heading">5. Personal information</h2>
              <p>
                For details on how we handle inquiry, client and B2B outreach data, please read our <a href="#privacy" onClick={(e) => { e.preventDefault(); onNavigate ? onNavigate('#privacy') : (window.location.hash = '#privacy'); }} className="policy-link">Privacy Policy</a>.
              </p>
            </section>

            {/* 6. Changes to this policy */}
            <section className="policy-item">
              <h2 className="policy-heading">6. Changes to this policy</h2>
              <p>
                We may update this policy if we change our website infrastructure or start using new tools. The latest version will always appear on this page with the updated date at the top.
              </p>
            </section>

            {/* 7. Contact us */}
            <section className="policy-item policy-item--contact">
              <h2 className="policy-heading">7. Contact us</h2>
              <p>If you have questions about cookies or this policy, contact us:</p>
              <div className="policy-contact-simple">
                <p><strong>NailedItBro</strong></p>
                <p>Email: <a href={`mailto:${EMAIL}`} className="policy-link">{EMAIL}</a></p>
                <p>Operating Base: Remote-first studio · Maharashtra, India</p>
              </div>
            </section>
          </div>

          {/* Simple Bottom Navigation */}
          <div className="policy-content__footer">
            <a
              href="#top"
              onClick={handleBack}
              className="policy-back-link"
            >
              ← Return to homepage
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="policy-top-btn"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </main>
    </article>
  )
}
