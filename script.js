const API_KEY = "6tB3wpUycQrLixHMcGuaxkEe1psy1EKo";

document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();

  fetch(`https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${encodeURIComponent(query)}&limit=20&rating=g`)
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById("gifContainer");
      container.innerHTML = "";


      data.data.forEach(gif => {
        const img = document.createElement("img");
        img.src = gif.images.fixed_width.url;
        container.appendChild(img);
      });
    });
});
