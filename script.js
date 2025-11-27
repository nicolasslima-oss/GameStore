const API_URL = 'http://localhost:3000/games';
const placeholderPoster = 'https://via.placeholder.com/300x450.png?text=Sem+Capa';
let allGames = [];

// Elementos
const gameList = document.getElementById('game-list');
const statTotal = document.getElementById('total-games-count');
const filterPlatform = document.getElementById('filter-platform');
const sortOrder = document.getElementById('sort-order');
const searchBar = document.getElementById('search-bar');
const modalBackdrop = document.getElementById('modal-backdrop');
const gameModal = document.getElementById('game-modal');
const form = document.getElementById('game-form');

// Inputs
const ids = ['game-id', 'title', 'platform', 'price', 'genre', 'releaseYear', 'imageUrl'];
const inputs = {};
ids.forEach(id => inputs[id] = document.getElementById(id));

// --- NOTIFICAÇÕES ---
function showNotification(msg, type = 'success') {
    const div = document.createElement('div');
    div.className = `toast toast-${type}`;
    div.innerHTML = `<i class="fa-solid fa-info-circle"></i> ${msg}`;
    document.getElementById('notification-container').appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

// --- LÓGICA DE DADOS ---
function updateStats(games) {
    if (statTotal) statTotal.textContent = games.length;
}

function updateFilters(games) {
    const platforms = [...new Set(games.map(g => g.platform))].sort();
    const current = filterPlatform.value;
    filterPlatform.innerHTML = '<option value="all">Todas Plataformas</option>';
    platforms.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p; opt.textContent = p;
        filterPlatform.appendChild(opt);
    });
    filterPlatform.value = current;
}

function applyFilters() {
    let result = [...allGames];
    
    // Busca
    const term = searchBar.value.toLowerCase();
    if (term) result = result.filter(g => g.title.toLowerCase().includes(term));

    // Plataforma
    const plat = filterPlatform.value;
    if (plat !== 'all') result = result.filter(g => g.platform === plat);

    // Ordenação
    const sort = sortOrder.value;
    if (sort === 'price-asc') result.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a,b) => b.price - a.price);

    renderList(result);
}

// --- API ---
async function fetchGames() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error;
        allGames = await res.json();
        updateStats(allGames);
        updateFilters(allGames);
        applyFilters();
    } catch (e) {
        showNotification('Erro ao conectar com servidor MySQL', 'error');
    }
}

async function saveGame(e) {
    e.preventDefault();
    const id = inputs['game-id'].value;
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    const body = {
        title: inputs['title'].value,
        platform: inputs['platform'].value,
        price: inputs['price'].value,
        genre: inputs['genre'].value,
        releaseYear: inputs['releaseYear'].value,
        imageUrl: inputs['imageUrl'].value
    };

    try {
        const res = await fetch(url, {
            method: method,
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(body)
        });
        if(!res.ok) throw new Error;
        showNotification('Salvo com sucesso!');
        closeModal();
        fetchGames();
    } catch (e) {
        showNotification('Erro ao salvar', 'error');
    }
}

async function deleteGame(id) {
    if(!confirm('Excluir este jogo?')) return;
    try {
        await fetch(`${API_URL}/${id}`, {method: 'DELETE'});
        showNotification('Excluído!');
        fetchGames();
    } catch (e) {
        showNotification('Erro ao excluir', 'error');
    }
}

// --- UI ---
function renderList(games) {
    gameList.innerHTML = '';
    games.forEach(g => {
        const li = document.createElement('li');
        li.className = 'game-item';
        li.innerHTML = `
            <img src="${g.imageUrl || placeholderPoster}" class="game-poster">
            <div class="game-info-overlay">
                <h3 class="game-title">${g.title}</h3>
                <div class="game-meta"><span>${g.platform}</span><span>${g.releaseYear}</span></div>
                <div class="game-price">R$ ${parseFloat(g.price).toFixed(2)}</div>
                <div class="game-actions">
                    <button class="btn-card btn-edit" onclick="editGame(${g.id})"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-card btn-delete" onclick="deleteGame(${g.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`;
        gameList.appendChild(li);
    });
}

function openModal() { modalBackdrop.classList.remove('hidden'); gameModal.classList.remove('hidden'); }
function closeModal() { modalBackdrop.classList.add('hidden'); gameModal.classList.add('hidden'); }

window.editGame = (id) => {
    const g = allGames.find(x => x.id === id);
    if(g) {
        inputs['game-id'].value = g.id;
        inputs['title'].value = g.title;
        inputs['platform'].value = g.platform;
        inputs['price'].value = g.price;
        inputs['genre'].value = g.genre;
        inputs['releaseYear'].value = g.releaseYear;
        inputs['imageUrl'].value = g.imageUrl;
        document.getElementById('poster-preview').src = g.imageUrl || placeholderPoster;
        openModal();
    }
}

// Listeners
document.getElementById('add-game-btn').addEventListener('click', () => {
    form.reset(); inputs['game-id'].value = ''; 
    document.getElementById('poster-preview').src = placeholderPoster;
    openModal();
});
document.getElementById('modal-close-btn').addEventListener('click', closeModal);
document.getElementById('cancel-button').addEventListener('click', closeModal);
form.addEventListener('submit', saveGame);
inputs['imageUrl'].addEventListener('input', (e) => document.getElementById('poster-preview').src = e.target.value || placeholderPoster);
searchBar.addEventListener('input', applyFilters);
filterPlatform.addEventListener('change', applyFilters);
sortOrder.addEventListener('change', applyFilters);

// Init
fetchGames();