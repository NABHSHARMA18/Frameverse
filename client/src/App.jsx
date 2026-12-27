import { useEffect, useMemo, useState } from "react";
import { Search, Clapperboard, Bookmark, Star, Play, X, Plus, Film, Sparkles, Menu } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const genres = ["All", "Sci-Fi", "Action", "Thriller", "Adventure", "Animation", "Drama"];

export default function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [active, setActive] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [user, setUser] = useState(() => localStorage.getItem("frameverse-user") || "");
  const [nameInput, setNameInput] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [toast, setToast] = useState("");
  const [showSaved, setShowSaved] = useState(false);

  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };

  useEffect(() => {
    fetch(`${API}/api/movies`).then(r => r.json()).then(setMovies).catch(() => notify("Could not load movies. Is the API running?"));
  }, []);

  useEffect(() => {
    if (!active) return;
    fetch(`${API}/api/reviews/${active.id}`).then(r => r.json()).then(setReviews).catch(() => setReviews([]));
  }, [active]);

  useEffect(() => {
    if (!user) { setWatchlist([]); return; }
    fetch(`${API}/api/watchlist/${encodeURIComponent(user)}`).then(r => r.json()).then(setWatchlist).catch(() => setWatchlist([]));
  }, [user]);

  const filtered = useMemo(() => movies.filter(m =>
    (genre === "All" || m.genre === genre) &&
    (m.title.toLowerCase().includes(query.toLowerCase()) || m.director.toLowerCase().includes(query.toLowerCase()))
  ), [movies, query, genre]);

  const featured = movies.find(m => m.id === "interstellar") || movies[0];
  const savedIds = new Set(watchlist.map(m => m.id));

  async function chooseUser() {
    const clean = nameInput.trim();
    if (!clean) return notify("Enter your name first.");
    setUser(clean); localStorage.setItem("frameverse-user", clean); setNameInput("");
  }

  async function toggleWatchlist(movie) {
    if (!user) return notify("Set your profile name first.");
    const exists = savedIds.has(movie.id);
    const response = await fetch(`${API}/api/watchlist`, {
      method: exists ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user, movieId: movie.id })
    });
    if (!response.ok) return notify("Could not update watchlist.");
    setWatchlist(current => exists ? current.filter(m => m.id !== movie.id) : [...current, movie]);
    notify(exists ? "Removed from watchlist" : "Added to watchlist");
  }

  async function submitReview(e) {
    e.preventDefault();
    if (!user) return notify("Set your profile name first.");
    if (!reviewText.trim()) return notify("Write a review first.");
    const response = await fetch(`${API}/api/reviews`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movieId: active.id, author: user, rating, text: reviewText })
    });
    const data = await response.json();
    if (!response.ok) return notify(data.message || "Could not post review.");
    setReviews(current => [data, ...current]); setReviewText(""); setRating(5); notify("Review published");
  }

  const visibleMovies = showSaved ? watchlist : filtered;

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><Clapperboard size={20}/></span>FRAME<span>VERSE</span></a>
      <nav><a href="#discover">Discover</a><a href="#watchlist" onClick={() => setShowSaved(true)}>Watchlist</a><a href="#about">About</a></nav>
      <div className="profile-area">
        {user ? <button className="profile-chip" onClick={() => { setUser(""); localStorage.removeItem("frameverse-user"); }}> <span>{user[0].toUpperCase()}</span>{user} · Sign out</button> :
          <form className="profile-form" onSubmit={e => { e.preventDefault(); chooseUser(); }}><input value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Your name" aria-label="Your name"/><button>Set profile</button></form>}
      </div>
    </header>

    <main>
      <section className="hero" style={{"--hero-image": `url(${featured?.poster || ""})`}}>
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={14}/> YOUR NEXT FAVORITE FILM AWAITS</div>
          <h1>Stories worth<br/><em>getting lost in.</em></h1>
          <p>Discover remarkable films. Share honest reviews.<br/>Find your next unforgettable story.</p>
          <a className="primary-btn" href="#discover"><Play size={16} fill="currentColor"/> Explore films</a>
        </div>
        <div className="hero-note"><span>CURATED FOR THE CURIOUS</span><b>01 / 07</b></div>
      </section>

      <section className="section" id="discover">
        <div className="section-heading"><div><div className="eyebrow">THE COLLECTION</div><h2>{showSaved ? "Your watchlist" : "Find your next story"}</h2></div>
          {showSaved && <button className="text-btn" onClick={() => setShowSaved(false)}>Back to discover ↗</button>}
        </div>
        {!showSaved && <div className="toolbar">
          <div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search films or directors..."/></div>
          <div className="genre-list">{genres.map(g => <button key={g} className={genre === g ? "genre active" : "genre"} onClick={() => setGenre(g)}>{g}</button>)}</div>
        </div>}
        <div className="movie-grid">
          {visibleMovies.map(movie => <article className="movie-card" key={movie.id}>
            <button className="poster-button" onClick={() => setActive(movie)} aria-label={`View ${movie.title}`}>
              <img src={movie.poster} alt={movie.title} loading="lazy" onError={e => {e.currentTarget.src="https://placehold.co/500x750/17171c/e9e4dc?text=Frameverse";}}/>
              <span className="poster-overlay"><span><Play size={16} fill="currentColor"/> View details</span></span>
            </button>
            <div className="movie-info"><div><h3>{movie.title}</h3><p>{movie.year} <i>·</i> {movie.genre}</p></div>
              <button className={savedIds.has(movie.id) ? "save-btn saved" : "save-btn"} onClick={() => toggleWatchlist(movie)} aria-label="Toggle watchlist"><Bookmark size={17} fill={savedIds.has(movie.id) ? "currentColor" : "none"}/></button>
            </div>
            <div className="movie-rating"><Star size={13} fill="currentColor"/> {movie.rating} <span> / 10</span></div>
          </article>)}
        </div>
        {visibleMovies.length === 0 && <div className="empty-state"><Film size={30}/><p>{showSaved ? "Your watchlist is empty. Save a film to find it here." : "No films found. Try another search."}</p></div>}
      </section>

      <section className="quote-band" id="about"><span>✳</span><p>“Cinema is a mirror that can change the world.”</p><small>— Diego Luna</small></section>
    </main>

    <footer><a className="brand" href="#"><span className="brand-mark"><Clapperboard size={17}/></span>FRAME<span>VERSE</span></a><p>Made for people who love getting lost in stories.</p><small>© 2026 Frameverse. A student MERN stack project.</small></footer>

    {active && <div className="modal-backdrop" onClick={() => setActive(null)}>
      <section className="movie-modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={() => setActive(null)}><X size={20}/></button>
        <div className="modal-top"><img src={active.poster} alt={active.title}/><div><div className="eyebrow">FILM SPOTLIGHT</div><h2>{active.title}</h2><p className="modal-meta">{active.year} · {active.genre} · {active.duration}</p><p>{active.synopsis}</p><p className="director">Directed by <b>{active.director}</b></p><button className="primary-btn" onClick={() => toggleWatchlist(active)}><Bookmark size={15}/> {savedIds.has(active.id) ? "Remove from watchlist" : "Add to watchlist"}</button></div></div>
        <div className="reviews-area"><h3>Community reviews <span>{reviews.length}</span></h3>
          <form className="review-form" onSubmit={submitReview}><label>Your rating</label><div className="rating-picker">{[1,2,3,4,5].map(n => <button type="button" key={n} onClick={() => setRating(n)} className={n <= rating ? "picked" : ""}><Star size={19} fill="currentColor"/></button>)}</div><textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="What did this film make you feel?" maxLength={600}/><button className="primary-btn"><Plus size={15}/> Publish review</button></form>
          <div className="review-list">{reviews.map(review => <article className="review-item" key={review._id}><div className="review-head"><b>{review.author}</b><span>{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</span></div><p>{review.text}</p></article>)}{reviews.length === 0 && <p className="muted">No reviews yet. Be the first to share your thoughts.</p>}</div>
        </div>
      </section>
    </div>}
    {toast && <div className="toast">{toast}</div>}
  </div>;
}
