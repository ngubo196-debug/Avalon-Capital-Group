import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Avalon Capital Group | ADA and Vantara | Pietermaritzburg',
  description: 'Avalon Capital Group is a Pietermaritzburg company with two businesses. ADA runs Google and Facebook ads and builds websites and business systems. Vantara helps people buy vehicles in South Africa. Founded and run by Luyanda Ngubo.',
  alternates: { canonical: 'https://www.avaloncapitalgroup.co.za/about' },
};

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is Avalon Capital Group?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Avalon Capital Group is a Pietermaritzburg company with two businesses. ADA runs Google and Facebook ads and builds websites and business systems. Vantara helps people buy vehicles in South Africa. Avalon Capital Group (Pty) Ltd is the registered company behind both.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is Avalon Capital Group an investment company or a brokerage?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. The name can sound that way, but Avalon Capital Group is not an investment company or a brokerage. We do not manage money, take investments or sell financial products. We run two businesses: ADA, which does ads, websites and business systems, and Vantara, which helps people buy vehicles.',
                },
              },
              {
                '@type': 'Question',
                name: 'Who is behind ACG?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Luyanda Ngubo, the founder. He spent three years selling cars on a dealership floor in Pietermaritzburg before starting the group. He runs ADA and Vantara himself, so you deal with the same person throughout.',
                },
              },
              {
                '@type': 'Question',
                name: 'How long has ACG been operating?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Avalon Capital Group was registered in March 2025 and has been operating since. ADA and Vantara both take on clients.",
                },
              },
              {
                '@type': 'Question',
                name: 'Is ACG a registered business?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Avalon Capital Group is a registered South African private company. Registration number 2025/671885/07. Registered and operating in KwaZulu-Natal.',
                },
              },
              {
                '@type': 'Question',
                name: 'What kinds of businesses does ADA work with?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Mostly service businesses: construction and renovation, fleet companies, logistics and transport, professional services, property and retail. ADA is based in Pietermaritzburg and works with businesses anywhere in South Africa.',
                },
              },
              {
                '@type': 'Question',
                name: 'How do I know which division is relevant to me?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Buying a vehicle in South Africa? Talk to Vantara. Want more customers, a website, ads or a system to run your business? Talk to ADA. Not sure? Send a message and we will point you the right way.",
                },
              },
            ],
          }),
        }}
      />
      <Nav />
      <div id="page-about" className="page acg-corporate-page" role="main">
        <style
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
        .acg-corporate-page {
          --acg-paper: #FBF8F3;
          --acg-ink: #221D17;
          --acg-terracotta: #C1682B;
          --acg-terracotta-deep: #96501F;
          --acg-tint: #F3EEE4;

          --black: var(--acg-paper);
          --surface: var(--acg-tint);
          --text: var(--acg-ink);
          --text-light: var(--acg-ink);
          --text-muted: rgba(34,29,23,0.68);
          --text-dim: rgba(34,29,23,0.5);
          --gold: var(--acg-terracotta);
          --gold-light: var(--acg-terracotta);
          --gold-dim: var(--acg-terracotta-deep);
          --border: rgba(34,29,23,0.12);
          --border-hover: rgba(34,29,23,0.22);

          background: var(--acg-paper);
          color: var(--acg-ink);
          font-family: 'DM Sans', sans-serif;
        }
        .acg-corporate-page h1,
        .acg-corporate-page h2:not(.founder-section *),
        .acg-corporate-page .section-title,
        .acg-corporate-page .division-name,
        .acg-corporate-page summary {
          font-family: 'Bodoni Moda', serif !important;
        }
        .acg-corporate-page .btn-primary {
          color: #FFFFFF !important;
        }
        .acg-corporate-page .inner-hero-bg {
          background: radial-gradient(ellipse 50% 70% at 90% 50%, rgba(193,104,43,0.05) 0%, transparent 70%);
        }
        .acg-corporate-page .founder-section {
          background: #0A0A0A;
        }
      `,
          }}
        />
        <div className="inner-hero">
          <svg className="inner-hero-geo" style={{position:'absolute', right:'-120px', top:'50%', transform:'translateY(-50%)', opacity:0.11, pointerEvents:'none', zIndex:1}} width="580" height="680" viewBox="0 0 580 680" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="#C1682B" strokeWidth="0.8">
              <polygon points="290,20 560,640 20,640"/>
              <polygon points="290,80 510,600 70,600"/>
              <polygon points="290,140 460,560 120,560"/>
            </g>
          </svg>
          <div className="inner-hero-bg" aria-hidden="true"></div>
          <Link className="back-btn" href="/" style={{cursor:'pointer', position:'relative', zIndex:10}}>Back to Home</Link>
          <div className="section-label">About the Group</div>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(40px,6vw,78px)', fontWeight:300, lineHeight:1.05, maxWidth:'720px'}}>
            Two businesses. One founder.<br /><em>Here&apos;s how it works.</em>
          </h1>
        </div>

        <section aria-labelledby="about-heading">
          <div className="section-label">Who We Are</div>
          <h2 className="section-title" id="about-heading">A group built on<br /><em>doing the work.</em></h2>
          <p className="section-body">Avalon Capital Group is a Pietermaritzburg company with two businesses. ADA runs Google and Facebook ads and builds websites and business systems. Vantara helps people buy vehicles in South Africa.</p>

          <div className="philosophy-grid" style={{marginTop:'72px'}}>
            <div className="philosophy-item">
              <div className="philosophy-num">01</div>
              <div className="philosophy-title">Based In Pietermaritzburg</div>
              <div className="philosophy-desc">We meet people in person across KwaZulu-Natal and work with clients anywhere in South Africa.</div>
            </div>
            <div className="philosophy-item">
              <div className="philosophy-num">02</div>
              <div className="philosophy-title">Two Separate Businesses</div>
              <div className="philosophy-desc">ADA is for businesses that want more customers. Vantara is for people buying a vehicle. You only deal with the one you need.</div>
            </div>
            <div className="philosophy-item">
              <div className="philosophy-num">03</div>
              <div className="philosophy-title">Judged On The Result</div>
              <div className="philosophy-desc">What counts is whether the calls came in, or whether you got the right vehicle at a fair price.</div>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <section className="founder-section">
          <div className="bg-name">NGUBO</div>
          <div className="gold-rule"></div>

          <div className="photo-col">
            <div className="photo-wrapper">
              <img
                className="founder-photo"
                src="/assets/luyanda-ngubo.jpg"
                alt="Luyanda Ngubo – Founder, Avalon Capital Group"
              />
            </div>
          </div>

          <div className="content-col">
            <div className="section-label">The Founder</div>
            <p className="overline">Founder &amp; Principal</p>
            <h2 className="founder-name">Luyanda<span>Ngubo</span></h2>
            <div className="title-tags">
              <span className="tag">Founder, ADA</span>
              <span className="tag">Founder, Vantara</span>
            </div>
            <div className="gold-divider"></div>
            <p className="founder-bio">
              Avalon started with a vision I carried for four years without knowing how to build it.<br /><br />
              No family money. Just a picture in my head of what was possible.<br /><br />
              The gap between that vision and today was filled with exposure, trial, and learning in environments I had no obvious right to be in. That&apos;s not a weakness. That&apos;s the credential.
            </p>
            <div className="metrics">
              <div className="metric-item">Runs ADA and Vantara himself</div>
              <div className="metric-item">Built in KwaZulu-Natal. Playing a bigger game.</div>
            </div>
            <div className="cta-row">
              <a href="https://wa.me/27712205313" className="cta-primary" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                </svg>
                Speak Directly
              </a>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <section aria-labelledby="divisions-heading">
          <div className="section-label">Our Divisions</div>
          <h2 className="section-title" id="divisions-heading">Two businesses.<br /><em>One standard.</em></h2>
          <p className="section-body">ADA works for businesses that want more customers. Vantara works for people buying a vehicle. Vuma, for business documents, is coming soon.</p>

          <div className="divisions-list">
            <Link className="division-row" href="/vantara">
              <div>
                <div className="division-role">Help Buying a Vehicle</div>
                <div className="division-name">Vantara</div>
              </div>
              <div className="division-desc">Finds the vehicle, checks it, negotiates the price and sorts out the paperwork.</div>
              <div className="division-arrow">→</div>
            </Link>
            <a className="division-row" href="https://adagrowth.co.za">
              <div>
                <div className="division-role">Ads, Websites &amp; Systems</div>
                <div className="division-name">ADA</div>
              </div>
              <div className="division-desc">Google and Facebook ads, Google listings, websites, and systems that keep jobs, quotes and stock in one place.</div>
              <div className="division-arrow">→</div>
            </a>
            <div className="division-row" style={{opacity:0.55, cursor:'default', pointerEvents:'none'}}>
              <div>
                <div className="division-role">Business Documents</div>
                <div className="division-name">Vuma</div>
              </div>
              <div className="division-desc">AI-generated quotes, invoices, and compliance documents for South African contractors. Coming soon.</div>
              <div></div>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <ScrollReveal delay={0}>
        <section aria-labelledby="faq-about-heading">
          <div className="section-label">Common Questions</div>
          <h2 className="section-title" id="faq-about-heading">About Avalon Capital Group.</h2>
          <div style={{marginTop:'48px'}}>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                What is Avalon Capital Group?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>Avalon Capital Group is a Pietermaritzburg company with two businesses. ADA runs Google and Facebook ads and builds websites and business systems. Vantara helps people buy vehicles in South Africa. Avalon Capital Group (Pty) Ltd is the registered company behind both.</p>
            </details>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                Is Avalon Capital Group an investment company or a brokerage?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>No. The name can sound that way, but Avalon Capital Group is not an investment company or a brokerage. We do not manage money, take investments or sell financial products. We run two businesses: ADA, which does ads, websites and business systems, and Vantara, which helps people buy vehicles.</p>
            </details>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                Who is behind ACG?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>Luyanda Ngubo, the founder. He spent three years selling cars on a dealership floor in Pietermaritzburg before starting the group. He runs ADA and Vantara himself, so you deal with the same person throughout.</p>
            </details>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                How long has ACG been operating?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>Avalon Capital Group was registered in March 2025 and has been operating since. ADA and Vantara both take on clients.</p>
            </details>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                Is ACG a registered business?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>Yes. Avalon Capital Group is a registered South African private company. Registration number 2025/671885/07. Registered and operating in KwaZulu-Natal.</p>
            </details>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                What kinds of businesses does ADA work with?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>Mostly service businesses: construction and renovation, fleet companies, logistics and transport, professional services, property and retail. ADA is based in Pietermaritzburg and works with businesses anywhere in South Africa.</p>
            </details>
            <details style={{borderTop:'1px solid var(--border)', padding:'24px 0', borderBottom:'1px solid var(--border)'}}>
              <summary style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', cursor:'pointer', listStyle:'none', color:'var(--text-light, #F0EDE8)'}}>
                How do I know which division is relevant to me?
              </summary>
              <p style={{fontSize:'14px', color:'var(--text-muted)', lineHeight:1.8, marginTop:'16px'}}>Buying a vehicle in South Africa? Talk to Vantara. Want more customers, a website, ads or a system to run your business? Talk to ADA. Not sure? Send a message and we will point you the right way.</p>
            </details>
          </div>
        </section>
        </ScrollReveal>

        <section style={{paddingTop:0, textAlign:'center'}}>
          <div style={{border:'1px solid var(--border)', padding:'64px 40px', maxWidth:'600px', margin:'0 auto'}}>
            <div className="section-label" style={{justifyContent:'center', marginBottom:'20px'}}>Get in Touch</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif", fontSize:'34px', fontWeight:300, marginBottom:'16px'}}>Interested in working<br />with the group?</h2>
            <p style={{fontSize:'13px', color:'var(--text-muted)', lineHeight:1.8, marginBottom:'32px'}}>Whether it&apos;s a vehicle or more customers, send us a message.</p>
            <Link className="btn-primary" href="/contact" style={{color:'#141414'}}>Start a Conversation</Link>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
