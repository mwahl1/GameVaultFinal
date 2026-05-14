
    var useState = React.useState;
    var useEffect = React.useEffect;



    function loadGames() {
        try { return JSON.parse(localStorage.getItem("gv-games")) || []; }
        catch(e) { return []; }
    }
    function saveGames(games) { localStorage.setItem("gv-games", JSON.stringify(games)); }

    function loadWatchlist() {
        try { return JSON.parse(localStorage.getItem("gv-watchlist")) || []; }
        catch(e) { return []; }
    }
    function saveWatchlist(list) { localStorage.setItem("gv-watchlist", JSON.stringify(list)); }

    function renderStars(n) {
        var s = "";
        for (var i = 0; i < 5; i++) { s += i < n ? "\u2605" : "\u2606"; }
        return s;
    }

    function daysUntil(dateStr) {
        if (!dateStr || dateStr === "TBD") return null;
        var diff = new Date(dateStr) - new Date();
        return Math.max(0, Math.ceil(diff / 86400000));
    }



    var UPCOMING = [
        { id: 1, title: "Forza Horizon 6", platforms: "Xbox, PC", date: "2026-05-19", month: "May", day: "19" },
        { id: 2, title: "007: First Light", platforms: "PC, PS5, Xbox", date: "TBD", month: "2026", day: "TBD" },
        { id: 3, title: "Blood of the Dawnwalker", platforms: "PC, PS5, Xbox", date: "2026-09-03", month: "Sep", day: "03" },
        { id: 4, title: "Phantom Blade 0", platforms: "PS5, PC", date: "2026-09-09", month: "Sep", day: "09" },
        { id: 5, title: "Marvel's Wolverine", platforms: "PS5", date: "2026-09-15", month: "Sep", day: "15" },
        { id: 6, title: "Fable", platforms: "PS5, Xbox, PC", date: "TBD", month: "Fall", day: "TBD" },
        { id: 7, title: "Grand Theft Auto VI", platforms: "PS5, Xbox Series X/S", date: "2026-11-19", month: "Nov", day: "19" },
        { id: 8, title: "Hollow Knight: Silksong", platforms: "PC, Switch", date: "TBD", month: "TBD", day: "TBD" },
        { id: 9, title: "The Elder Scrolls VI", platforms: "TBA", date: "TBD", month: "TBD", day: "TBD" },
        { id: 10, title: "Subnautica 2", platforms: "PC", date: "TBD", month: "2026", day: "TBD" }
    ];



    function StarRating(props) {
        var rating = props.rating;
        var onRate = props.onRate;
        var btns = [];
        for (var i = 1; i <= 5; i++) {
            (function(val) {
                btns.push(
                    <button key={val} type="button" className={"star-btn" + (val <= rating ? " filled" : "")}
                        onClick={function() { onRate(val); }}>
                        {val <= rating ? "\u2605" : "\u2606"}
                    </button>
                );
            })(i);
        }
        return <div>{btns}</div>;
    }



    function Dashboard(props) {
        var games = props.games;
        var playing = games.filter(function(g) { return g.status === "Playing"; });
        var want = games.filter(function(g) { return g.status === "Want to Play"; });
        var completed = games.filter(function(g) { return g.status === "Completed"; });
        var avgRating = 0;
        var rated = completed.filter(function(g) { return g.rating > 0; });
        if (rated.length > 0) {
            var total = 0;
            rated.forEach(function(g) { total += g.rating; });
            avgRating = (total / rated.length).toFixed(1);
        }

        var wantSorted = want.slice().sort(function(a, b) {
            if (a.priority === "None" && b.priority === "None") return 0;
            if (a.priority === "None") return 1;
            if (b.priority === "None") return -1;
            return a.priority.localeCompare(b.priority);
        });

        return (
            <div>
                <h1 className="page-title">Dashboard</h1>
                <p className="page-sub">Your gaming overview at a glance.</p>

                <div className="stat-grid">
                    <div className="stat-box">
                        <div className="stat-num" style={{color:"var(--green)"}}>{playing.length}</div>
                        <div className="stat-label">Playing</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-num" style={{color:"var(--amber)"}}>{want.length}</div>
                        <div className="stat-label">Want to Play</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-num" style={{color:"var(--accent)"}}>{completed.length}</div>
                        <div className="stat-label">Completed</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-num">{games.length}</div>
                        <div className="stat-label">Total</div>
                    </div>
                </div>

                <div className="grid-2">
                    <div className="card">
                        <div className="card-title">Currently Playing <span className="badge badge-playing">{playing.length}</span></div>
                        {playing.length === 0 && <p style={{color:"var(--text-dim)", fontSize:"14px"}}>Nothing in progress. Add a game to get started.</p>}
                        {playing.slice(0, 5).map(function(g) {
                            return (
                                <div className="game-item" key={g.id}>
                                    <div>
                                        <div className="game-title">{g.title}</div>
                                        <div className="game-meta">{g.platform} &bull; {g.genre}</div>
                                    </div>
                                    <span className="badge badge-playing">Playing</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className="card">
                        <div className="card-title">Up Next <span className="badge badge-want">{want.length}</span></div>
                        {want.length === 0 && <p style={{color:"var(--text-dim)", fontSize:"14px"}}>No games queued up yet.</p>}
                        {wantSorted.slice(0, 5).map(function(g) {
                            return (
                                <div className="game-item" key={g.id}>
                                    <div>
                                        <div className="game-title">{g.title}</div>
                                        <div className="game-meta">{g.platform}{g.priority !== "None" ? " \u2022 " + g.priority : ""}</div>
                                    </div>
                                    <span className="badge badge-want">Queued</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="card" style={{marginTop:"16px"}}>
                    <div className="card-title">Recently Completed <span className="badge badge-completed">{completed.length}</span></div>
                    {completed.length === 0 && <p style={{color:"var(--text-dim)", fontSize:"14px"}}>No completed games yet.</p>}
                    <div className="grid-4">
                        {completed.slice(-4).reverse().map(function(g) {
                            return (
                                <div key={g.id} style={{background:"var(--surface2)", borderRadius:"8px", padding:"14px"}}>
                                    <div className="game-title">{g.title}</div>
                                    <div className="game-meta">{g.platform} &bull; {g.genre}</div>
                                    {g.rating > 0 && <div className="stars" style={{marginTop:"6px"}}>{renderStars(g.rating)}</div>}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }



    function Library(props) {
        var games = props.games;
        var setGames = props.setGames;
        var search = useState(""); var searchVal = search[0]; var setSearch = search[1];
        var statusF = useState("All"); var statusFilter = statusF[0]; var setStatusFilter = statusF[1];
        var platF = useState("All"); var platFilter = platF[0]; var setPlatFilter = platF[1];
        var sortS = useState("newest"); var sortBy = sortS[0]; var setSortBy = sortS[1];
        var showForm = useState(false); var formOpen = showForm[0]; var setFormOpen = showForm[1];
        var editS = useState(null); var editId = editS[0]; var setEditId = editS[1];

        var titleS = useState(""); var title = titleS[0]; var setTitle = titleS[1];
        var platformS = useState("PC"); var platform = platformS[0]; var setPlatform = platformS[1];
        var genreS = useState("Action"); var genre = genreS[0]; var setGenre = genreS[1];
        var statusSt = useState("Playing"); var status = statusSt[0]; var setStatus = statusSt[1];
        var priorityS = useState("None"); var priority = priorityS[0]; var setPriority = priorityS[1];
        var ratingS = useState(0); var rating = ratingS[0]; var setRating = ratingS[1];

        function resetForm() {
            setTitle(""); setPlatform("PC"); setGenre("Action"); setStatus("Playing"); setPriority("None"); setRating(0); setEditId(null);
        }

        function handleSubmit(e) {
            e.preventDefault();
            if (!title.trim()) return;
            var updated;
            if (editId) {
                updated = games.map(function(g) {
                    if (g.id === editId) return Object.assign({}, g, { title: title.trim(), platform: platform, genre: genre, status: status, priority: priority, rating: parseInt(rating) });
                    return g;
                });
            } else {
                var game = { id: Date.now(), title: title.trim(), platform: platform, genre: genre, status: status, priority: priority, rating: parseInt(rating), review: "", hoursPlayed: 0, added: new Date().toISOString() };
                updated = games.concat([game]);
            }
            setGames(updated);
            saveGames(updated);
            resetForm();
            setFormOpen(false);
        }

        function startEdit(g) {
            setTitle(g.title); setPlatform(g.platform); setGenre(g.genre); setStatus(g.status); setPriority(g.priority); setRating(g.rating); setEditId(g.id); setFormOpen(true);
        }

        function removeGame(id) {
            var updated = games.filter(function(g) { return g.id !== id; });
            setGames(updated);
            saveGames(updated);
        }

        var filtered = games.filter(function(g) {
            var matchSearch = g.title.toLowerCase().indexOf(searchVal.toLowerCase()) > -1;
            var matchStatus = statusFilter === "All" || g.status === statusFilter;
            var matchPlat = platFilter === "All" || g.platform === platFilter;
            return matchSearch && matchStatus && matchPlat;
        });

        if (sortBy === "alpha") filtered.sort(function(a, b) { return a.title.localeCompare(b.title); });
        else if (sortBy === "rating") filtered.sort(function(a, b) { return (b.rating || 0) - (a.rating || 0); });
        else filtered.sort(function(a, b) { return b.id - a.id; });

        return (
            <div>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"20px", flexWrap:"wrap", gap:"12px"}}>
                    <div>
                        <h1 className="page-title">My Library</h1>
                        <p className="page-sub" style={{marginBottom:0}}>{games.length} game{games.length !== 1 ? "s" : ""} tracked</p>
                    </div>
                    <button className="btn btn-accent" onClick={function() { resetForm(); setFormOpen(!formOpen); }}>
                        {formOpen ? "Cancel" : "+ Add Game"}
                    </button>
                </div>

                {formOpen && (
                    <div className="card">
                        <div className="card-title">{editId ? "Edit Game" : "Add a Game"}</div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group" style={{flex:2}}>
                                    <label className="form-label">Title</label>
                                    <input className="form-input" type="text" placeholder="e.g. Elden Ring" value={title} onChange={function(e){setTitle(e.target.value);}} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Platform</label>
                                    <select className="form-select" value={platform} onChange={function(e){setPlatform(e.target.value);}}>
                                        <option>PC</option><option>PS5</option><option>Xbox</option><option>Switch</option><option>Mobile</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Genre</label>
                                    <select className="form-select" value={genre} onChange={function(e){setGenre(e.target.value);}}>
                                        <option>Action</option><option>RPG</option><option>FPS</option><option>Adventure</option><option>Strategy</option><option>Simulation</option><option>Platformer</option><option>Horror</option><option>Sports</option><option>Other</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Status</label>
                                    <select className="form-select" value={status} onChange={function(e){setStatus(e.target.value);}}>
                                        <option>Playing</option><option>Want to Play</option><option>Completed</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Priority</label>
                                    <select className="form-select" value={priority} onChange={function(e){setPriority(e.target.value);}}>
                                        <option>None</option><option>#1 - Play Next</option><option>#2 - High</option><option>#3 - Medium</option><option>#4 - Low</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Rating</label>
                                    <StarRating rating={rating} onRate={setRating} />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-accent">{editId ? "Save Changes" : "Add to Library"}</button>
                        </form>
                    </div>
                )}

                <div className="filter-bar">
                    <input className="search-sm" type="text" placeholder="Search..." value={searchVal} onChange={function(e){setSearch(e.target.value);}} />
                    {["All","Playing","Want to Play","Completed"].map(function(s){
                        return <button key={s} className={"filter-pill" + (statusFilter === s ? " active" : "")} onClick={function(){setStatusFilter(s);}}>{s}</button>;
                    })}
                    <select className="form-select" style={{width:"auto", padding:"6px 10px", fontSize:"13px", background:"var(--bg)", border:"1px solid var(--border)", borderRadius:"20px", color:"var(--text-dim)"}} value={sortBy} onChange={function(e){setSortBy(e.target.value);}}>
                        <option value="newest">Newest</option>
                        <option value="alpha">A-Z</option>
                        <option value="rating">Rating</option>
                    </select>
                </div>

                {filtered.length === 0 && (
                    <div className="empty">
                        <p>{games.length === 0 ? "Your library is empty. Add your first game above." : "No games match your filters."}</p>
                    </div>
                )}

                {filtered.length > 0 && (
                    <div className="card" style={{padding:"0", overflow:"auto"}}>
                        <table className="game-table">
                            <thead>
                                <tr>
                                    <th>Game</th><th>Platform</th><th>Genre</th><th>Status</th><th>Priority</th><th>Rating</th><th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(function(g) {
                                    var badgeClass = g.status === "Playing" ? "badge-playing" : g.status === "Want to Play" ? "badge-want" : "badge-completed";
                                    return (
                                        <tr key={g.id}>
                                            <td style={{fontWeight:600}}>{g.title}</td>
                                            <td><span className="badge badge-platform">{g.platform}</span></td>
                                            <td style={{color:"var(--text-dim)"}}>{g.genre}</td>
                                            <td><span className={"badge " + badgeClass}>{g.status}</span></td>
                                            <td style={{color: g.priority !== "None" ? "var(--amber)" : "var(--text-dim)"}}>{g.priority !== "None" ? g.priority : "\u2014"}</td>
                                            <td>{g.rating > 0 ? <span className="stars">{renderStars(g.rating)}</span> : <span style={{color:"var(--text-dim)"}}>{"\u2014"}</span>}</td>
                                            <td>
                                                <button className="btn btn-outline btn-sm" style={{marginRight:"6px"}} onClick={function(){startEdit(g);}}>Edit</button>
                                                <button className="btn btn-danger btn-sm" onClick={function(){removeGame(g.id);}}>Del</button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        );
    }



    function Upcoming(props) {
        var watchlist = props.watchlist;
        var setWatchlist = props.setWatchlist;

        function toggleWatch(id) {
            var updated;
            if (watchlist.indexOf(id) > -1) {
                updated = watchlist.filter(function(w) { return w !== id; });
            } else {
                updated = watchlist.concat([id]);
            }
            setWatchlist(updated);
            saveWatchlist(updated);
        }

        var sorted = UPCOMING.slice().sort(function(a, b) {
            if (a.date === "TBD") return 1;
            if (b.date === "TBD") return -1;
            return new Date(a.date) - new Date(b.date);
        });

        var watched = sorted.filter(function(r) { return watchlist.indexOf(r.id) > -1; });

        return (
            <div>
                <h1 className="page-title">Upcoming Releases</h1>
                <p className="page-sub">Track the games you're waiting for.</p>

                <div className="grid-2">
                    <div>
                        <div className="card">
                            <div className="card-title">All Upcoming</div>
                            {sorted.map(function(r) {
                                var days = daysUntil(r.date);
                                var isWatched = watchlist.indexOf(r.id) > -1;
                                return (
                                    <div className="release-item" key={r.id}>
                                        <div className="release-date">
                                            <div className="release-month">{r.month}</div>
                                            <div className="release-day">{r.day}</div>
                                        </div>
                                        <div className="release-info">
                                            <h4>{r.title}</h4>
                                            <p>{r.platforms}</p>
                                        </div>
                                        <div style={{display:"flex", gap:"8px", alignItems:"center"}}>
                                            <span className={days !== null ? "countdown" : "countdown countdown-tbd"}>
                                                {days !== null ? days + "d" : "TBD"}
                                            </span>
                                            <button className={"btn btn-sm " + (isWatched ? "btn-green" : "btn-outline")} onClick={function(){toggleWatch(r.id);}}>
                                                {isWatched ? "Watching" : "+ Watch"}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div>
                        <div className="card">
                            <div className="card-title">Your Watchlist <span className="badge badge-completed">{watched.length}</span></div>
                            {watched.length === 0 && <p style={{color:"var(--text-dim)", fontSize:"14px"}}>Click "+ Watch" to track a release.</p>}
                            {watched.map(function(r) {
                                var days = daysUntil(r.date);
                                return (
                                    <div className="game-item" key={r.id}>
                                        <div>
                                            <div className="game-title">{r.title}</div>
                                            <div className="game-meta">{r.platforms}</div>
                                        </div>
                                        <span className={days !== null ? "countdown" : "countdown countdown-tbd"}>
                                            {days !== null ? days + "d" : "TBD"}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        );
    }



    function Reviews(props) {
        var games = props.games;
        var setGames = props.setGames;
        var completed = games.filter(function(g) { return g.status === "Completed"; });
        var selS = useState(""); var selectedId = selS[0]; var setSelectedId = selS[1];
        var revS = useState(""); var reviewText = revS[0]; var setReviewText = revS[1];
        var hrsS = useState(""); var hours = hrsS[0]; var setHours = hrsS[1];
        var ratS = useState(0); var newRating = ratS[0]; var setNewRating = ratS[1];

        function handleReview(e) {
            e.preventDefault();
            if (!selectedId) return;
            var id = parseInt(selectedId);
            var updated = games.map(function(g) {
                if (g.id === id) {
                    return Object.assign({}, g, {
                        review: reviewText.trim(),
                        hoursPlayed: parseInt(hours) || 0,
                        rating: newRating || g.rating
                    });
                }
                return g;
            });
            setGames(updated);
            saveGames(updated);
            setSelectedId(""); setReviewText(""); setHours(""); setNewRating(0);
        }

        var reviewed = completed.filter(function(g) { return g.review && g.review.length > 0; });
        var unreviewed = completed.filter(function(g) { return !g.review || g.review.length === 0; });

        return (
            <div>
                <h1 className="page-title">Reviews</h1>
                <p className="page-sub">Rate and review the games you've finished.</p>

                {completed.length === 0 && (
                    <div className="empty"><p>Mark some games as Completed in your Library to write reviews.</p></div>
                )}

                {unreviewed.length > 0 && (
                    <div className="card">
                        <div className="card-title">Write a Review</div>
                        <form onSubmit={handleReview}>
                            <div className="form-row">
                                <div className="form-group" style={{flex:2}}>
                                    <label className="form-label">Game</label>
                                    <select className="form-select" value={selectedId} onChange={function(e){setSelectedId(e.target.value);}}>
                                        <option value="">Select a completed game...</option>
                                        {unreviewed.map(function(g) { return <option key={g.id} value={g.id}>{g.title}</option>; })}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Rating</label>
                                    <StarRating rating={newRating} onRate={setNewRating} />
                                </div>
                                <div className="form-group" style={{maxWidth:"100px"}}>
                                    <label className="form-label">Hours</label>
                                    <input className="form-input" type="number" placeholder="0" value={hours} onChange={function(e){setHours(e.target.value);}} />
                                </div>
                            </div>
                            <div className="form-group" style={{marginBottom:"12px"}}>
                                <label className="form-label">Your Review</label>
                                <textarea className="form-textarea" placeholder="What did you think?" value={reviewText} onChange={function(e){setReviewText(e.target.value);}}></textarea>
                            </div>
                            <button type="submit" className="btn btn-accent">Save Review</button>
                        </form>
                    </div>
                )}

                {reviewed.length > 0 && (
                    <div className="card" style={{marginTop:"16px"}}>
                        <div className="card-title">Your Reviews <span className="badge badge-completed">{reviewed.length}</span></div>
                        {reviewed.map(function(g) {
                            return (
                                <div className="review-card" key={g.id}>
                                    <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"8px"}}>
                                        <div>
                                            <h4>{g.title}</h4>
                                            <div className="game-meta">{g.platform} &bull; {g.genre}{g.hoursPlayed > 0 ? " \u2022 " + g.hoursPlayed + " hrs" : ""}</div>
                                        </div>
                                        <div className="stars">{renderStars(g.rating)}</div>
                                    </div>
                                    <div className="review-text">"{g.review}"</div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    }



    function Stats(props) {
        var games = props.games;
        if (games.length === 0) {
            return (
                <div>
                    <h1 className="page-title">Stats</h1>
                    <p className="page-sub">A breakdown of your library.</p>
                    <div className="empty"><p>Add some games to your library to see stats here.</p></div>
                </div>
            );
        }

        var playing = games.filter(function(g) { return g.status === "Playing"; }).length;
        var want = games.filter(function(g) { return g.status === "Want to Play"; }).length;
        var completed = games.filter(function(g) { return g.status === "Completed"; }).length;
        var totalHours = 0;
        games.forEach(function(g) { totalHours += (g.hoursPlayed || 0); });


        var genres = {};
        games.forEach(function(g) {
            genres[g.genre] = (genres[g.genre] || 0) + 1;
        });
        var genreList = Object.keys(genres).map(function(k) { return { name: k, count: genres[k] }; });
        genreList.sort(function(a, b) { return b.count - a.count; });
        var maxGenre = genreList.length > 0 ? genreList[0].count : 1;


        var platforms = {};
        games.forEach(function(g) {
            platforms[g.platform] = (platforms[g.platform] || 0) + 1;
        });
        var platList = Object.keys(platforms).map(function(k) { return { name: k, count: platforms[k] }; });
        platList.sort(function(a, b) { return b.count - a.count; });
        var maxPlat = platList.length > 0 ? platList[0].count : 1;


        var topRated = games.filter(function(g) { return g.rating > 0; }).sort(function(a, b) { return b.rating - a.rating; }).slice(0, 5);

        return (
            <div>
                <h1 className="page-title">Stats</h1>
                <p className="page-sub">A breakdown of your library.</p>

                <div className="stat-grid">
                    <div className="stat-box">
                        <div className="stat-num">{games.length}</div>
                        <div className="stat-label">Total Games</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-num" style={{color:"var(--green)"}}>{completed}</div>
                        <div className="stat-label">Completed</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-num" style={{color:"var(--amber)"}}>{totalHours}</div>
                        <div className="stat-label">Hours Logged</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-num" style={{color:"var(--purple)"}}>{genreList.length}</div>
                        <div className="stat-label">Genres Played</div>
                    </div>
                </div>

                <div className="grid-2">
                    <div className="card">
                        <div className="card-title">By Genre</div>
                        {genreList.map(function(g) {
                            return (
                                <div className="stat-bar-wrap" key={g.name}>
                                    <div className="stat-bar-label"><span>{g.name}</span><span>{g.count}</span></div>
                                    <div className="stat-bar"><div className="stat-bar-fill" style={{width: (g.count / maxGenre * 100) + "%"}}></div></div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="card">
                        <div className="card-title">By Platform</div>
                        {platList.map(function(p) {
                            return (
                                <div className="stat-bar-wrap" key={p.name}>
                                    <div className="stat-bar-label"><span>{p.name}</span><span>{p.count}</span></div>
                                    <div className="stat-bar"><div className="stat-bar-fill" style={{width: (p.count / maxPlat * 100) + "%", background:"var(--amber)"}}></div></div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {topRated.length > 0 && (
                    <div className="card" style={{marginTop:"16px"}}>
                        <div className="card-title">Top Rated</div>
                        {topRated.map(function(g) {
                            return (
                                <div className="game-item" key={g.id}>
                                    <div>
                                        <div className="game-title">{g.title}</div>
                                        <div className="game-meta">{g.platform} &bull; {g.genre}</div>
                                    </div>
                                    <span className="stars">{renderStars(g.rating)}</span>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="card" style={{marginTop:"16px"}}>
                    <div className="card-title">Status Breakdown</div>
                    <div className="stat-bar-wrap">
                        <div className="stat-bar-label"><span>Playing</span><span>{playing}</span></div>
                        <div className="stat-bar"><div className="stat-bar-fill" style={{width: (playing / games.length * 100) + "%", background:"var(--green)"}}></div></div>
                    </div>
                    <div className="stat-bar-wrap">
                        <div className="stat-bar-label"><span>Want to Play</span><span>{want}</span></div>
                        <div className="stat-bar"><div className="stat-bar-fill" style={{width: (want / games.length * 100) + "%", background:"var(--amber)"}}></div></div>
                    </div>
                    <div className="stat-bar-wrap">
                        <div className="stat-bar-label"><span>Completed</span><span>{completed}</span></div>
                        <div className="stat-bar"><div className="stat-bar-fill" style={{width: (completed / games.length * 100) + "%", background:"var(--accent)"}}></div></div>
                    </div>
                </div>
            </div>
        );
    }



    function App() {
        var pageS = useState("dashboard");
        var page = pageS[0]; var setPage = pageS[1];
        var gamesS = useState(loadGames());
        var games = gamesS[0]; var setGames = gamesS[1];
        var watchS = useState(loadWatchlist());
        var watchlist = watchS[0]; var setWatchlist = watchS[1];

        var pages = ["dashboard", "library", "upcoming", "reviews", "stats"];

        return (
            <div>
                <div className="topbar">
                    <div className="logo"><span className="logo-game">GAME</span><span className="logo-vault">VAULT</span></div>
                    <div className="nav-links">
                        {pages.map(function(p) {
                            return (
                                <button key={p} className={"nav-btn" + (page === p ? " active" : "")} onClick={function(){setPage(p);}}>
                                    {p.charAt(0).toUpperCase() + p.slice(1)}
                                </button>
                            );
                        })}
                    </div>
                </div>
                <div className="main">
                    {page === "dashboard" && <Dashboard games={games} />}
                    {page === "library" && <Library games={games} setGames={setGames} />}
                    {page === "upcoming" && <Upcoming watchlist={watchlist} setWatchlist={setWatchlist} />}
                    {page === "reviews" && <Reviews games={games} setGames={setGames} />}
                    {page === "stats" && <Stats games={games} />}
                </div>
            </div>
        );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

