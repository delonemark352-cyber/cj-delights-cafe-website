
import { useState } from "react";
import { Menu, X, ArrowUpRight, Instagram, Facebook } from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=90",
  coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
  dessert: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  food: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  interior: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85"
};

const collections = [
  { title: "Artisan Coffee", type: "01 / COFFEE", image: photos.coffee },
  { title: "Sweet Delights", type: "02 / DESSERTS", image: photos.dessert },
  { title: "Fresh & Delicious", type: "03 / CUISINE", image: photos.food }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">CJ</span>
          <span className="brand-name">CJ DELIGHTS<small>CAFÉ & MORE</small></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#story" onClick={closeMenu}>Our Story</a>
          <a href="#menu" onClick={closeMenu}>Collections</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Discover More <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <section className="hero" id="home" style={{ backgroundImage: `url(${photos.hero})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="eyebrow light">A LITTLE MOMENT OF HAPPINESS</p>
          <h1>Where Every Moment<br/><em>Becomes a Delight.</em></h1>
          <p className="hero-description">
            Experience the art of fine taste, thoughtfully crafted with love.
          </p>
          <a className="button button-light" href="#menu">Explore Our Collections <ArrowUpRight size={17}/></a>
        </div>
        <div className="hero-bottom"><span>CRAFTED WITH LOVE</span><span>01 — 03</span></div>
      </section>

      <section className="intro section" id="story">
        <div className="intro-image">
          <img src={photos.interior} alt="Elegant café interior"/>
          <span className="image-note">A place to slow down.</span>
        </div>
        <div className="intro-copy">
          <p className="eyebrow">THE CJ DELIGHTS STORY</p>
          <h2>More than a café.<br/><em>A feeling.</em></h2>
          <div className="gold-line"></div>
          <p className="body-copy">
            Every beautiful moment deserves something delicious.
            At CJ DELIGHTS, we celebrate the little things through
            memorable flavours, warm moments and thoughtful details.
          </p>
          <a className="text-link" href="#experience">Discover our story <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section className="collections section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A TASTE OF SOMETHING SPECIAL</p>
            <h2>Our Signature <em>Collections</em></h2>
          </div>
          <p className="heading-note">Thoughtfully selected. Beautifully enjoyed.</p>
        </div>

        <div className="collection-grid">
          {collections.map((item) => (
            <article className="collection-card" key={item.title}>
              <div className="collection-image">
                <img src={item.image} alt={item.title}/>
                <span className="card-arrow"><ArrowUpRight size={20}/></span>
              </div>
              <p className="eyebrow">{item.type}</p>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-photo" style={{ backgroundImage: `url(${photos.interior})` }}></div>
        <div className="experience-content">
          <p className="eyebrow light">THE ART OF ENJOYING LIFE</p>
          <h2>Good taste.<br/><em>Beautiful moments.</em></h2>
          <p>Come for the flavours. Stay for the feeling. Make every visit a moment worth remembering.</p>
          <a className="button button-outline" href="#contact">Explore the experience <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section className="closing section" id="contact">
        <p className="eyebrow">YOUR NEXT LITTLE JOY</p>
        <h2>Taste the Joy,<br/><em>Love Every Bite.</em></h2>
        <p className="closing-copy">Something delightful is always waiting for you.</p>
        <a className="button button-dark" href="#home">Back to the top <ArrowUpRight size={17}/></a>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">CJ</span>
          <span className="brand-name">CJ DELIGHTS<small>CAFÉ & MORE</small></span>
        </a>
        <p>Taste the Joy, Love Every Bite.</p>
        <div className="socials">
          <a href="#contact" aria-label="Instagram"><Instagram size={18}/></a>
          <a href="#contact" aria-label="Facebook"><Facebook size={18}/></a>
        </div>
        <small className="copyright">© 2027 CJ DELIGHTS. All rights reserved.</small>
      </footer>
    </main>
  );
}
