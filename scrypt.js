function relancerGif() {
    const img = document.getElementById("monGif");
      const gif = document.getElementById('monGif');
  const urlBase = 'GROSBISOUS.gif';
  // Durée exacte de votre GIF en millisecondes (ex: 3000 pour 3 secondes)
  const dureeGif = 5000; 

  setInterval(() => {
    // Le timestamp (?t=...) empêche le navigateur d'utiliser le cache figé
    gif.src = `${urlBase}?t=${new Date().getTime()}`;
  }, dureeGif);
}

relancerGif();