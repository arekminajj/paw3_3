const API_KEY = "6tB3wpUycQrLixHMcGuaxkEe1psy1EKo";
let currentPage = 0;
let currentQuery = "";
const limit = 20;

const container = document.getElementById("gifContainer");

function fetchGifs(query, page) {
  const offset = page * limit;

  fetch(`https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${encodeURIComponent(query)}&limit=${limit}&rating=g&offset=${offset}`)
    .then(response => response.json())
    .then(data => {
      container.innerHTML = "";
      data.data.forEach(gif => {
        const img = document.createElement("img");
        img.src = gif.images.fixed_width.url;
        container.appendChild(img);
      });
    });
}

document.getElementById("searchBtn").addEventListener("click", () => {
  currentQuery = document.getElementById("searchInput").value.trim();
  if (!currentQuery) return;
  currentPage = 0;
  fetchGifs(currentQuery, currentPage);
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (!currentQuery) return;
  currentPage++;
  fetchGifs(currentQuery, currentPage);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (!currentQuery || currentPage === 0) return;
  currentPage--;
  fetchGifs(currentQuery, currentPage);
});
