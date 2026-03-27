import { hymns, categories } from './data.js';

// --- STATE MANAGEMENT ---
let currentUser = localStorage.getItem('hymn_current_user') || null;
const getUsers = () => JSON.parse(localStorage.getItem('hymn_users')) || {};
const saveUsers = (users) => localStorage.setItem('hymn_users', JSON.stringify(users));

const getFavorites = () => {
    if (!currentUser) return [];
    return JSON.parse(localStorage.getItem(`hymn_favs_${currentUser}`)) || [];
};
const saveFavorites = (favs) => {
    if (currentUser) {
        localStorage.setItem(`hymn_favs_${currentUser}`, JSON.stringify(favs));
    }
};

let currentHymn = null;
const audioPlayer = document.getElementById('html-audio-element');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initRouter();
    initAuth();
    initAudioPlayer();
    
    renderCategories();
    renderPopularHymns();
    
    // Search listeners
    document.getElementById('hero-search-btn').addEventListener('click', () => {
        const query = document.getElementById('hero-search-input').value;
        document.getElementById('search-input').value = query;
        window.location.hash = '#search';
        renderSearchResults();
    });
    
    document.getElementById('search-input').addEventListener('input', renderSearchResults);
    document.getElementById('category-filter').addEventListener('change', renderSearchResults);

    // Back button in Detail view
    document.getElementById('btn-back').addEventListener('click', () => {
        window.history.back();
    });
});

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.style.background = type === 'success' ? 'var(--color-primary)' : 'var(--color-error)';
    toast.style.color = 'white';
    toast.style.padding = 'var(--spacing-sm) var(--spacing-md)';
    toast.style.borderRadius = 'var(--radius-sm)';
    toast.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    toast.style.fontSize = '0.9rem';
    toast.style.animation = 'fadeIn 0.3s ease';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// --- ROUTING ---
function initRouter() {
    const handleHashPath = () => {
        let hash = window.location.hash || '#home';
        
        // Hide all views & inactive navs
        document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
        
        let viewId = hash;
        let params = null;
        if (hash.includes('?')) {
            const parts = hash.split('?');
            viewId = parts[0];
            params = new URLSearchParams(parts[1]);
        }
        
        const targetView = document.getElementById(`view-${viewId.substring(1)}`);
        if (targetView) {
            targetView.classList.add('active');
        } else {
            document.getElementById('view-home').classList.add('active'); // fallback
            viewId = '#home';
        }

        const navLink = document.querySelector(`.nav-link[href="${viewId}"]`);
        if (navLink) navLink.classList.add('active');
        
        // Page specific logic
        if (viewId === '#search') {
            renderSearchResults();
        } else if (viewId === '#hymn' && params) {
            loadHymnDetail(params.get('id'));
        } else if (viewId === '#favorites') {
            renderFavorites();
        }
        
        window.scrollTo(0, 0);
        document.getElementById('nav-links').classList.remove('show');
    };

    window.addEventListener('hashchange', handleHashPath);
    handleHashPath();
    
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        document.getElementById('nav-links').classList.toggle('show');
    });
}

// --- AUTH LOGIC ---
function initAuth() {
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    const favLink = document.getElementById('nav-favorites');
    const greeting = document.getElementById('user-greeting');
    
    const updateAuthUI = () => {
        if (currentUser) {
            authButtons.style.display = 'none';
            userMenu.style.display = 'flex';
            favLink.classList.remove('hidden');
            greeting.textContent = `Hi, ${currentUser}`;
            lucide.createIcons();
        } else {
            authButtons.style.display = 'flex';
            userMenu.style.display = 'none';
            favLink.classList.add('hidden');
        }
    };
    
    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('reg-username').value.trim();
        const pass = document.getElementById('reg-password').value;
        const users = getUsers();
        const err = document.getElementById('register-error');
        
        if (users[user]) {
            err.textContent = "Username already exists.";
            err.classList.remove('hidden');
            return;
        }
        
        users[user] = pass;
        saveUsers(users);
        currentUser = user;
        localStorage.setItem('hymn_current_user', currentUser);
        updateAuthUI();
        window.location.hash = '#home';
        showToast('Account created successfully!');
    });
    
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('login-username').value.trim();
        const pass = document.getElementById('login-password').value;
        const users = getUsers();
        const err = document.getElementById('login-error');
        
        if (!users[user] || users[user] !== pass) {
            err.textContent = "Invalid username or password.";
            err.classList.remove('hidden');
            return;
        }
        
        currentUser = user;
        localStorage.setItem('hymn_current_user', currentUser);
        updateAuthUI();
        window.location.hash = '#home';
        showToast('Logged in successfully!');
    });
    
    document.getElementById('btn-logout').addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('hymn_current_user');
        updateAuthUI();
        if (window.location.hash === '#favorites') {
            window.location.hash = '#home';
        }
        showToast('Logged out');
    });
    
    updateAuthUI();
}

// --- RENDERING VIEWS ---
function createHymnCard(hymn) {
    const isFav = getFavorites().includes(hymn.id);
    const div = document.createElement('div');
    div.className = 'card';
    div.style.cursor = 'pointer';
    div.onclick = () => window.location.hash = `#hymn?id=${hymn.id}`;
    
    div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <span class="badge" style="margin-bottom: 0.5rem;">${hymn.category}</span>
            <i data-lucide="heart" class="${isFav ? 'text-primary' : 'text-muted'}" style="${isFav ? 'fill: var(--color-primary); color: var(--color-primary);' : ''}"></i>
        </div>
        <h3 style="margin-top: 0.5rem; font-size: 1.15rem; margin-bottom: 0.25rem;">${hymn.title}</h3>
        <p class="text-sm text-muted">${hymn.author}</p>
    `;
    return div;
}

function renderPopularHymns() {
    const grid = document.getElementById('popular-hymns-grid');
    grid.innerHTML = '';
    const popular = hymns.filter(h => h.popular).slice(0, 3);
    popular.forEach(h => {
        grid.appendChild(createHymnCard(h));
    });
    lucide.createIcons();
}

function renderCategories() {
    const container = document.getElementById('categories-container');
    const select = document.getElementById('category-filter');
    
    container.innerHTML = '';
    
    categories.forEach(cat => {
        const span = document.createElement('span');
        span.className = 'badge';
        span.style.cursor = 'pointer';
        span.style.fontSize = '0.9rem';
        span.style.padding = '8px 16px';
        span.textContent = cat;
        span.onclick = () => {
            select.value = cat;
            window.location.hash = '#search';
        };
        container.appendChild(span);
        
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}

function renderSearchResults() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const cat = document.getElementById('category-filter').value;
    
    let results = hymns.filter(h => {
        const matchesQuery = h.title.toLowerCase().includes(query) || 
                             h.author.toLowerCase().includes(query) || 
                             h.lyrics.toLowerCase().includes(query);
        const matchesCat = cat ? h.category === cat : true;
        return matchesQuery && matchesCat;
    });
    
    const list = document.getElementById('search-results-list');
    const noResults = document.getElementById('no-results');
    
    list.innerHTML = '';
    if (results.length === 0) {
        list.classList.add('hidden');
        noResults.classList.remove('hidden');
    } else {
        list.classList.remove('hidden');
        noResults.classList.add('hidden');
        results.forEach(h => {
            const div = document.createElement('div');
            div.className = 'card';
            div.style.marginBottom = 'var(--spacing-md)';
            div.style.display = 'flex';
            div.style.justifyContent = 'space-between';
            div.style.alignItems = 'center';
            div.innerHTML = `
                <div>
                    <span class="badge" style="margin-bottom:0.25rem;">${h.category}</span>
                    <h3 style="margin:0; font-size: 1.25rem;">${h.title}</h3>
                    <p class="text-sm text-muted" style="margin:0;">${h.author}</p>
                </div>
                <button class="btn btn-outline" onclick="window.location.hash='#hymn?id=${h.id}'">View</button>
            `;
            list.appendChild(div);
        });
    }
}

function renderFavorites() {
    const notLoggedIn = document.getElementById('favorites-not-logged-in');
    const empty = document.getElementById('favorites-empty');
    const grid = document.getElementById('favorites-grid');
    
    grid.innerHTML = '';
    
    if (!currentUser) {
        notLoggedIn.classList.remove('hidden');
        empty.classList.add('hidden');
        grid.classList.add('hidden');
        return;
    }
    
    notLoggedIn.classList.add('hidden');
    
    const favIds = getFavorites();
    const favHymns = hymns.filter(h => favIds.includes(h.id));
    
    if (favHymns.length === 0) {
        empty.classList.remove('hidden');
        grid.classList.add('hidden');
    } else {
        empty.classList.add('hidden');
        grid.classList.remove('hidden');
        favHymns.forEach(h => {
            grid.appendChild(createHymnCard(h));
        });
        lucide.createIcons();
    }
}

// --- HYMN DETAIL LOGIC ---
function loadHymnDetail(id) {
    const h = hymns.find(hy => hy.id === id);
    if (!h) {
        window.location.hash = '#search';
        return;
    }
    currentHymn = h;
    
    document.getElementById('hymn-detail-title').textContent = h.title;
    document.getElementById('hymn-detail-author').textContent = h.author;
    document.getElementById('hymn-detail-category').textContent = h.category;
    document.getElementById('hymn-detail-lyrics').textContent = h.lyrics; // preserves whitespace due to pre-line in CSS
    
    updateFavoriteBtnUI();
    
    const playBtn = document.getElementById('btn-play-hymn');
    playBtn.onclick = () => {
        playAudio(h);
    };
    
    const favBtn = document.getElementById('btn-favorite-hymn');
    favBtn.onclick = () => {
        if (!currentUser) {
            showToast('Please log in to save favorites', 'error');
            window.location.hash = '#login';
            return;
        }
        
        const favs = getFavorites();
        if (favs.includes(h.id)) {
            const index = favs.indexOf(h.id);
            favs.splice(index, 1);
            showToast('Removed from favorites');
        } else {
            favs.push(h.id);
            showToast('Added to favorites');
        }
        saveFavorites(favs);
        updateFavoriteBtnUI();
    };
}

function updateFavoriteBtnUI() {
    if (!currentHymn) return;
    const favBtn = document.getElementById('btn-favorite-hymn');
    const isFav = getFavorites().includes(currentHymn.id);
    
    if (isFav) {
        favBtn.innerHTML = '<i data-lucide="heart" style="fill: var(--color-primary);"></i> Remove Favorite';
    } else {
        favBtn.innerHTML = '<i data-lucide="heart"></i> Add to Favorites';
    }
    lucide.createIcons();
}

// --- AUDIO PLAYER LOGIC ---
function initAudioPlayer() {
    const container = document.getElementById('audio-player-container');
    const playBtn = document.getElementById('btn-player-play');
    const pauseBtn = document.getElementById('btn-player-pause');
    const closeBtn = document.getElementById('btn-player-close');
    const timeDisplay = document.getElementById('player-time');
    
    const formatTime = (time) => {
        if (isNaN(time)) return '0:00';
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return `${min}:${sec.toString().padStart(2, '0')}`;
    };
    
    audioPlayer.addEventListener('timeupdate', () => {
        timeDisplay.textContent = `${formatTime(audioPlayer.currentTime)} / ${formatTime(audioPlayer.duration)}`;
    });
    
    audioPlayer.addEventListener('ended', () => {
        playBtn.style.display = 'block';
        pauseBtn.style.display = 'none';
        showToast('Playback finished');
    });
    
    playBtn.addEventListener('click', () => {
        audioPlayer.play();
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'block';
    });
    
    pauseBtn.addEventListener('click', () => {
        audioPlayer.pause();
        pauseBtn.style.display = 'none';
        playBtn.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', () => {
        audioPlayer.pause();
        container.classList.remove('visible');
    });
}

function playAudio(hymn) {
    const container = document.getElementById('audio-player-container');
    const title = document.getElementById('player-title');
    const author = document.getElementById('player-author');
    const playBtn = document.getElementById('btn-player-play');
    const pauseBtn = document.getElementById('btn-player-pause');
    
    if (audioPlayer.src !== hymn.audioUrl) {
        audioPlayer.src = hymn.audioUrl;
    }
    
    title.textContent = hymn.title;
    author.textContent = hymn.author;
    
    audioPlayer.play().then(() => {
        container.classList.add('visible');
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'block';
    }).catch(e => {
        showToast("Error playing audio. Dummy link may be broken.", "error");
        console.error(e);
    });
}
