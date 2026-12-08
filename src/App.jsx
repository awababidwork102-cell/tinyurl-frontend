import { useState } from "react";
import "./App.css";

const API_URL = "https://tinyurlserver-production-93172c5f.up.railway.app";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleShorten = async (e) => {
    e.preventDefault();

    if (!longUrl.trim()) {
      alert("Please enter a URL");
      return;
    }

    let url;
    try {
      url = new URL(
        longUrl.startsWith("http") ? longUrl : `https://${longUrl}`
      );
    } catch {
      alert("Please enter a valid URL");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ longUrl: url.href }),
      });

      const data = await res.json();
      console.log("Backend response:", data);

      const id = data.shortId || data.data?.shortId || data.url?.shortId;
      const link = data.shortURL || (id ? `${API_URL}/${id}` : "");

      if (!res.ok || !link) {
        alert("Could not shorten the URL. Please try again.");
        return;
      }

      setShortUrl(link);
      setCopied(false);
    } catch (err) {
      console.error(err);
      alert("Cannot connect to the server");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
    } catch {
      alert("Unable to copy URL");
    }
  };

  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">↗</span>
          TinyURL
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <a href="#home" className="nav-btn">
          Get Started
        </a>
      </nav>

      <main>

        <section className="hero" id="home">

          <div className="hero-badge">
            ✨ SIMPLE URL SHORTENER
          </div>

          <h1>
            Shorten Your Links.
            <br />
            <span>Expand Your Reach.</span>
          </h1>

          <p className="hero-description">
            Make your long URLs short, simple and easy to share.
            Start shortening your links today!
          </p>

          <form className="shortener-box" onSubmit={handleShorten}>

            <div className="input-wrapper">
              <span className="link-icon">🔗</span>

              <input
                type="text"
                placeholder="Paste your long URL here..."
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
              />
            </div>

            <button type="submit">
              
              Shorten URL →
            </button>

          </form>

          {shortUrl && (
            <div className="result-box">

              <div>
                <small>Your Short URL</small>
                <h3>{shortUrl}</h3>
              </div>

              <button onClick={handleCopy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>

            </div>
          )}

          <div className="trust-text">
            🔒 Simple &nbsp; • &nbsp; Fast &nbsp; • &nbsp; Free
          </div>

        </section>

        <section className="features" id="features">

          <div className="section-heading">
            <span>OUR FEATURES</span>
            <h2>Why Choose TinyURL?</h2>
            <p>Everything you need to manage your links.</p>
          </div>

          <div className="feature-grid">

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast & Easy</h3>
              <p>
                Shorten your long URLs in just a few seconds.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3>Easy Sharing</h3>
              <p>
                Copy your short links and share them anywhere.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>
                Enjoy a clean experience on mobile and desktop.
              </p>
            </div>

          </div>

        </section>

        <section className="about" id="about">
          <h2>Make Your Links Shorter!</h2>
          <p>
            TinyURL makes sharing long links easier than ever.
          </p>
          <a href="#home">Shorten a Link ↑</a>
        </section>

      </main>

      <footer>
        <div className="logo">
          <span className="logo-icon">↗</span>
          TinyURL
        </div>

        <p>© 2026 TinyURL. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;