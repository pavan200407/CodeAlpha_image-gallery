const photos = [
  { title: "Quiet Forest", category: "nature", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=85", alt: "Sunlight filtering through a green forest" },
  { title: "Mountain Escape", category: "nature", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=85", alt: "Mountain peaks beneath a clear sky" },
  { title: "Ocean Calm", category: "nature", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&auto=format&fit=crop&q=85", alt: "Blue ocean waves" },
  { title: "Desert Light", category: "nature", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&auto=format&fit=crop&q=85", alt: "Warm desert dunes" },
  { title: "Misty Lake", category: "nature", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&auto=format&fit=crop&q=85", alt: "Still lake surrounded by mountains" },
  { title: "Green Valley", category: "nature", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200&auto=format&fit=crop&q=85", alt: "Green valley and distant mountains" },
  { title: "Wild Beauty", category: "wildlife", image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1200&auto=format&fit=crop&q=85", alt: "Fox in its natural habitat" },
  { title: "Gentle Giant", category: "wildlife", image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&auto=format&fit=crop&q=85", alt: "Elephant in the wild" },
  { title: "Into the Wild", category: "wildlife", image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&auto=format&fit=crop&q=85", alt: "Wild animal in a natural landscape" },
  { title: "Forest Friend", category: "wildlife", image: "https://images.unsplash.com/photo-1484406566174-9da000fda645?w=1200&auto=format&fit=crop&q=85", alt: "Deer standing in a forest" },
  { title: "Colorful Wings", category: "wildlife", image: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=1200&auto=format&fit=crop&q=85", alt: "Butterfly resting on a flower" },
  { title: "Soft Petals", category: "flowers", image: "https://images.unsplash.com/photo-1490718720478-364a07a997cd?w=1200&auto=format&fit=crop&q=85", alt: "Delicate pink flower" },
  { title: "Golden Bloom", category: "flowers", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&auto=format&fit=crop&q=85", alt: "Colorful flowers in a garden" },
  { title: "Spring Details", category: "flowers", image: "https://images.unsplash.com/photo-1609601678994-714bfe5700e4?w=1200&auto=format&fit=crop&q=85", alt: "Pink gerbera daisy in a detailed macro close-up" },
  { title: "Garden Morning", category: "flowers", image: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&auto=format&fit=crop&q=85", alt: "Bright garden flowers" },
  { title: "Old World Charm", category: "architecture", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&auto=format&fit=crop&q=85", alt: "Beautiful architectural building" },
  { title: "City Lines", category: "architecture", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&auto=format&fit=crop&q=85", alt: "Modern architecture" },
  { title: "Historic Details", category: "architecture", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200&auto=format&fit=crop&q=85", alt: "Historic building facade" },
  { title: "Urban Geometry", category: "architecture", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=85", alt: "Tall city buildings" },
  { title: "The Courtyard", category: "architecture", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&auto=format&fit=crop&q=85&sat=-20", alt: "Architectural courtyard" }
];

const gallery = document.getElementById("gallery");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const resultsLine = document.getElementById("resultsLine");
const emptyState = document.getElementById("emptyState");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCount = document.getElementById("lightboxCount");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const menuToggle = document.getElementById("menuToggle");
const menuPanel = document.getElementById("menuPanel");
const themeButtons = document.querySelectorAll(".theme-btn");

let activeCategory = "all";
let favoriteIds = new Set();
try { favoriteIds = new Set(JSON.parse(localStorage.getItem("clickscape-favorites") || "[]")); } catch (error) {}
const downloadBtn = document.getElementById("downloadBtn");
const favoriteBtn = document.getElementById("favoriteBtn");
const shareBtn = document.getElementById("shareBtn");
const favoritesMenuBtn = document.getElementById("favoritesMenuBtn");
const favoriteCount = document.getElementById("favoriteCount");
let visiblePhotos = [...photos];
let currentIndex = 0;
let lastFocusedElement = null;

function renderGallery() {
  const query = searchInput.value.trim().toLowerCase();
  visiblePhotos = photos.filter(photo => {
    const matchesCategory = activeCategory === "all" || (activeCategory === "favorites" ? favoriteIds.has(photo.title) : photo.category === activeCategory);
    const matchesSearch = photo.title.toLowerCase().includes(query) ||
      photo.category.toLowerCase().includes(query) || photo.alt.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  gallery.innerHTML = "";
  visiblePhotos.forEach((photo, index) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${photo.title}`);
    const isFavorite = favoriteIds.has(photo.title);
    card.innerHTML = `<img src="${photo.image}" alt="${photo.alt}" loading="lazy">
      <button class="card-favorite ${isFavorite ? "is-favorite" : ""}" type="button" aria-label="${isFavorite ? "Remove" : "Add"} ${photo.title} ${isFavorite ? "from" : "to"} favorites" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
      <div class="card-overlay"><h2>${photo.title}</h2><p>${photo.category}</p></div>`;
    card.addEventListener("click", event => { if (event.target.closest(".card-favorite")) return; openLightbox(index); });
    card.querySelector(".card-favorite").addEventListener("click", event => { event.stopPropagation(); toggleFavorite(photo); });
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index);
      }
    });
    gallery.appendChild(card);
  });
  resultsLine.textContent = `Showing ${visiblePhotos.length} photograph${visiblePhotos.length === 1 ? "" : "s"}`;
  emptyState.hidden = visiblePhotos.length !== 0;
  updateFavoriteCount();
}

function setActiveFilter(button) {
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
}

function updateLightbox() {
  const photo = visiblePhotos[currentIndex];
  if (!photo) return;
  lightboxImg.src = photo.image;
  lightboxImg.alt = photo.alt;
  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.category;
  lightboxCount.textContent = `${currentIndex + 1} / ${visiblePhotos.length}`;
  const isFavorite = favoriteIds.has(photo.title);
  favoriteBtn.textContent = isFavorite ? "♥ Saved" : "♡ Favorite";
  favoriteBtn.classList.toggle("is-favorite", isFavorite);
  favoriteBtn.setAttribute("aria-pressed", String(isFavorite));
}


function saveFavorites() { try { localStorage.setItem("clickscape-favorites", JSON.stringify([...favoriteIds])); } catch (error) {} updateFavoriteCount(); }
function updateFavoriteCount() { favoriteCount.textContent = String(favoriteIds.size); }
function toggleFavorite(photo) {
  if (!photo) return;
  if (favoriteIds.has(photo.title)) favoriteIds.delete(photo.title); else favoriteIds.add(photo.title);
  saveFavorites(); renderGallery();
  const newIndex = visiblePhotos.findIndex(item => item.title === photo.title);
  if (lightbox.classList.contains("open") && newIndex !== -1) { currentIndex = newIndex; updateLightbox(); }
  else if (lightbox.classList.contains("open") && activeCategory === "favorites") closeLightbox();
}
async function downloadCurrentImage() {
  const photo = visiblePhotos[currentIndex]; if (!photo) return;
  const filename = `clickscape-${photo.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;
  try {
    const response = await fetch(photo.image, { mode: "cors" }); if (!response.ok) throw new Error("Download failed");
    const blob = await response.blob(); const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = objectUrl; link.download = filename;
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(objectUrl);
  } catch (error) { window.open(photo.image, "_blank", "noopener"); }
}
async function shareCurrentImage() {
  const photo = visiblePhotos[currentIndex]; if (!photo) return;
  const data = { title: `${photo.title} · Clickscape`, text: `Check out "${photo.title}" in Clickscape.`, url: photo.image };
  try {
    if (navigator.share) await navigator.share(data);
    else if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(`${data.text} ${data.url}`); shareBtn.textContent = "✓ Link copied"; setTimeout(() => shareBtn.textContent = "↗ Share", 1800); }
    else window.prompt("Copy this image link:", photo.image);
  } catch (error) { if (error.name !== "AbortError") window.prompt("Copy this image link:", photo.image); }
}

function openLightbox(index) {
  if (!visiblePhotos.length) return;
  lastFocusedElement = document.activeElement;
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}
function moveImage(direction) {
  if (!visiblePhotos.length) return;
  currentIndex = (currentIndex + direction + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

filterButtons.forEach(button => button.addEventListener("click", () => {
  activeCategory = button.dataset.filter;
  setActiveFilter(button);
  renderGallery();
}));
searchInput.addEventListener("input", renderGallery);
favoritesMenuBtn.addEventListener("click", () => {
  activeCategory = "favorites";
  filterButtons.forEach(button => { const active = button.dataset.filter === "favorites"; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
  renderGallery(); menuPanel.hidden = true; menuToggle.setAttribute("aria-expanded", "false");
});
downloadBtn.addEventListener("click", downloadCurrentImage);
favoriteBtn.addEventListener("click", () => toggleFavorite(visiblePhotos[currentIndex]));
shareBtn.addEventListener("click", shareCurrentImage);
nextBtn.addEventListener("click", () => moveImage(1));
prevBtn.addEventListener("click", () => moveImage(-1));
closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") moveImage(1);
  if (event.key === "ArrowLeft") moveImage(-1);
});

// Menu opens and closes when the Menu button is clicked.
menuToggle.addEventListener("click", () => {
  const isOpen = !menuPanel.hidden;
  menuPanel.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

// Apply and remember the selected color theme.
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach(button => {
    const selected = button.dataset.themeChoice === theme;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  try { localStorage.setItem("gallery-theme", theme); } catch (error) { /* storage may be unavailable */ }
}
themeButtons.forEach(button => button.addEventListener("click", () => applyTheme(button.dataset.themeChoice)));
let savedTheme = "light";
try { savedTheme = localStorage.getItem("gallery-theme") || "light"; } catch (error) {}
applyTheme(savedTheme);

document.addEventListener("click", event => {
  if (!event.target.closest(".menu")) {
    menuPanel.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderGallery();
