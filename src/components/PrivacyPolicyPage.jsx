import { useEffect } from 'react'
import { EMAIL } from '../data'

export default function PrivacyPolicyPage({ onNavigate }) {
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
      {/* Dark Ambient Hero Banner (Inspired by reference, NailedItBro studio style) */}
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
            Privacy <span className="policy-hero__title-accent">Policy</span>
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
            NailedItBro respects your privacy. This policy explains what personal information we collect through our website (<a href="https://naileditbro.com" className="policy-link">naileditbro.com</a>), our social channels, and publicly available business sources for B2B outreach, how we use and store it, and the choices you have. NailedItBro is a remote-first digital product studio based in Maharashtra, India, working with clients worldwide.
          </p>

          <div className="policy-sections">
            {/* 1. Information we collect */}
            <section className="policy-item">
              <h2 className="policy-heading">1. Information we collect</h2>
              <ul className="policy-list">
                <li>
                  <strong>Contact form:</strong> Your name, email address and phone number. This is the only information the website asks you to enter. The site has no accounts, logins or sign-ups.
                </li>
                <li>
                  <strong>Messages and project details:</strong> Anything you send us by email, WhatsApp or social media, such as your company, requirements, budget or files.
                </li>
                <li>
                  <strong>B2B outreach &amp; prospect data (Article 14 UK/EU GDPR notice):</strong> For relevant business-to-business outreach, we collect publicly available or directory-listed business contact information—specifically names, business/work email addresses, business phone numbers, company names, roles and public profile links—from <strong>Google Maps, Instagram, Apollo, Clutch and Contra</strong>.
                </li>
                <li>
                  <strong>Billing details:</strong> If you become a client, the information we need to send invoices and receive payment. We do not store full card numbers.
                </li>
                <li>
                  <strong>Basic technical data:</strong> Your IP address, browser, device and the pages you visit, collected automatically when you use the site. See our Cookie Policy for details.
                </li>
              </ul>
              <p className="policy-note">
                Please do not send us sensitive information such as health records, government ID numbers or bank passwords.
              </p>
            </section>

            {/* 2. How we use your information */}
            <section className="policy-item">
              <h2 className="policy-heading">2. How we use your information &amp; legal bases</h2>
              <p>We use your information to:</p>
              <ul className="policy-list">
                <li>Reply to your inquiries and prepare proposals (contractual necessity / steps prior to a contract);</li>
                <li>Conduct relevant B2B outreach to businesses and professionals whose public profiles or listings match the design, engineering or automation services we provide (our <strong>legitimate interest</strong> in growing our studio, balanced against your right to opt out at any time);</li>
                <li>Deliver and support the services you hire us for;</li>
                <li>Send invoices, process payments and keep business records;</li>
                <li>Send updates about NailedItBro, where you have agreed or the law allows;</li>
                <li>Keep the website secure and improve it, and meet our legal obligations.</li>
              </ul>
              <p className="policy-note">
                <strong>How to opt out of B2B outreach:</strong> You can object or opt out at any time by replying &quot;unsubscribe&quot; or &quot;opt out&quot; to any outreach email, or by emailing <a href={`mailto:${EMAIL}`} className="policy-link">{EMAIL}</a>. When you opt out, we immediately stop outreach and place your email on a suppression list (or delete your record upon request).
              </p>
            </section>

            {/* 3. How we share and store your information */}
            <section className="policy-item">
              <h2 className="policy-heading">3. Tools we use &amp; how we share your information</h2>
              <p>We do not sell your personal information. To run our studio, CRM and website, we store and process data using trusted third-party tools and service providers:</p>
              <ul className="policy-list">
                <li><strong>Email, outreach &amp; productivity:</strong> Titan Mail, Google Workspace, Google Sheets and Apollo;</li>
                <li><strong>Website hosting &amp; CRM database:</strong> Vercel (website hosting and edge delivery) and MongoDB (our internal CRM database);</li>
                <li><strong>Supporting services:</strong> Payment, banking and accounting tools when you become a client;</li>
                <li><strong>Advisers &amp; legal requirements:</strong> Professional advisers (lawyers, accountants) or authorities when required by law, or a successor if our business is ever transferred or merged.</li>
              </ul>
              <p className="policy-note">
                These providers act as our service providers / data processors and may process your information only to provide services to us.
              </p>
            </section>

            {/* 4. Cookies */}
            <section className="policy-item">
              <h2 className="policy-heading">4. Cookies</h2>
              <p>
                We use cookies and similar technologies on our website. How they work and how to manage them is explained in our Cookie Policy.
              </p>
            </section>

            {/* 5. Social media and our WhatsApp community */}
            <section className="policy-item">
              <h2 className="policy-heading">5. Social media and our WhatsApp community</h2>
              <p>
                We have pages on LinkedIn, Instagram and Facebook, and a WhatsApp community. When you follow, message, comment on or join them, that platform's own privacy policy applies and the platform controls that data.
              </p>
              <p>
                In the WhatsApp community, your display name and phone number may be visible to admins and, depending on your settings, to other members. Joining is voluntary and you can leave at any time. We use community contact details only to run the community and share NailedItBro updates.
              </p>
            </section>

            {/* 6. Working with clients */}
            <section className="policy-item">
              <h2 className="policy-heading">6. Working with clients</h2>
              <p>
                When we build or manage a website, app, game, dashboard or social media account for a client, we may handle personal data belonging to that client's own users. We do this only on the client's instructions. If you are a user of a product we built for someone else, please contact that company about your data.
              </p>
            </section>

            {/* 7. International transfers */}
            <section className="policy-item">
              <h2 className="policy-heading">7. International transfers</h2>
              <p>
                We are based in India, and our service providers may operate from other countries. Your information may therefore be processed outside the country where you live. Where the law requires it, we use appropriate safeguards to protect it.
              </p>
            </section>

            {/* 8. How long we keep your information */}
            <section className="policy-item">
              <h2 className="policy-heading">8. How long we keep your information</h2>
              <p>We keep personal information only for as long as needed for the purpose it was collected:</p>
              <ul className="policy-list">
                <li><strong>B2B outreach leads:</strong> Leads that do not reply or engage are deleted after <strong>12 months</strong>. If you ask to opt out, we retain only a minimal do-not-contact record (your email address) to ensure we do not message you again.</li>
                <li><strong>Website inquiries &amp; proposals:</strong> Kept for up to <strong>24 months</strong> after our last communication unless a project begins or you ask us to delete them sooner.</li>
                <li><strong>Client, invoice &amp; tax records:</strong> Retained for up to <strong>8 years</strong> as required under Indian accounting and tax laws.</li>
              </ul>
            </section>

            {/* 9. Your rights */}
            <section className="policy-item">
              <h2 className="policy-heading">9. Your rights (UK/EU GDPR &amp; India DPDP Act)</h2>
              <p>
                Depending on where you live—including under the <strong>UK GDPR</strong>, <strong>EU GDPR</strong>, and <strong>India&apos;s Digital Personal Data Protection (DPDP) Act, 2023</strong>—you have rights regarding your personal data:
              </p>
              <ul className="policy-list">
                <li><strong>Access &amp; summary:</strong> Request confirmation of whether we hold your data and receive a copy of it;</li>
                <li><strong>Correction &amp; completion:</strong> Ask us to correct inaccurate or incomplete personal information;</li>
                <li><strong>Erasure (&quot;right to be forgotten&quot;):</strong> Ask us to delete your personal information when it is no longer needed or where you withdraw consent;</li>
                <li><strong>Objection &amp; opt-out:</strong> Object to B2B outreach or processing based on legitimate interests at any time;</li>
                <li><strong>Withdraw consent &amp; grievance redressal:</strong> Withdraw consent at any time, nominate another person to exercise rights in the event of death or incapacity (under the DPDP Act), and raise a complaint with our Grievance Desk or your local data protection authority (such as the UK ICO, your EU supervisory authority, or the Data Protection Board of India).</li>
              </ul>
              <p>
                To exercise any of these rights, email <a href={`mailto:${EMAIL}`} className="policy-link">{EMAIL}</a>. We may verify your identity before acting on your request and will respond within 30 days (or earlier where required by law).
              </p>
            </section>

            {/* 10. Security */}
            <section className="policy-item">
              <h2 className="policy-heading">10. Security</h2>
              <p>
                We use reasonable measures to protect your information, such as secure connections and limited access. No system is completely secure, so we cannot guarantee absolute security.
              </p>
            </section>

            {/* 11. Children */}
            <section className="policy-item">
              <h2 className="policy-heading">11. Children</h2>
              <p>
                Our website and services are meant for businesses and adults. We do not knowingly collect personal information from anyone under 16. If you think a child has sent us information, contact us and we will delete it.
              </p>
            </section>

            {/* 12. Changes to this policy */}
            <section className="policy-item">
              <h2 className="policy-heading">12. Changes to this policy</h2>
              <p>
                We may update this policy from time to time. The latest version will always be on this page, with the effective date at the top.
              </p>
            </section>

            {/* 13. Contact us & Grievance Redressal */}
            <section className="policy-item policy-item--contact">
              <h2 className="policy-heading">13. Contact us &amp; grievance contact</h2>
              <p>If you have questions, opt-out requests, data rights inquiries, or grievances under India&apos;s DPDP Act or UK/EU GDPR, contact our Privacy &amp; Grievance Desk:</p>
              <div className="policy-contact-simple">
                <p><strong>NailedItBro — Privacy &amp; Grievance Desk</strong></p>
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
