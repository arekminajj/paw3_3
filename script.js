window.onload= function() {
  fetch('https://api.giphy.com/v1/gifs/random?api_key=6tB3wpUycQrLixHMcGuaxkEe1psy1EKo&rating=g')
    .then(r => r.json())
    .then(data => {
      var random_gif = document.getElementById("random_gif");

      random_gif.src = data.data.images.original.url;
    });
};
