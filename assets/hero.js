// Homepage species slideshow (plain JavaScript, no framework).
(function () {
  var birds = [
    { slug: "gyrfalcon", title: "Gyrfalcon", latin: "Falco rusticolus", image: "/images/gyrfalcon.jpg", credit: "Ólafur Larsen · CC BY-SA 2.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Falco_rusticolus_white.jpg" },
    { slug: "peregrine-falcon", title: "Peregrine Falcon", latin: "Falco peregrinus", image: "/images/peregrine.jpg", credit: "Christopher Watson · CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Falco_peregrinus_good_-_Christopher_Watson.jpg" },
    { slug: "saker-falcon", title: "Saker Falcon", latin: "Falco cherrug", image: "/images/saker.jpg", credit: "Bohuš Číčel · CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Falco_cherrug_1_%28Bohu%C5%A1_%C4%8C%C3%AD%C4%8Del%29.jpg" },
    { slug: "lanner-falcon", title: "Lanner Falcon", latin: "Falco biarmicus", image: "/images/lanner.jpg", credit: "Bernard DUPONT · CC BY-SA 2.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Lanner_Falcon_%28Falco_biarmicus%29_%2832149378587%29.jpg" },
    { slug: "asian-houbara", title: "Asian Houbara", latin: "Chlamydotis macqueenii", image: "/images/asian-houbara.jpg", credit: "Kudaibergen Amirekul · CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Asian_Houbara_%28Chlamydotis_macqueenii%29_male_courtship%2C_Kazakhstan.jpg" },
    { slug: "african-houbara", title: "North African Houbara", latin: "Chlamydotis undulata", image: "/images/african-houbara.jpg", credit: "Mourad Harzallah · CC BY 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chlamydotis_undulata_250544786.jpg" }
  ];
  var hero = document.querySelector("section.hero");
  if (!hero) return;
  var img = hero.querySelector(".hero-image");
  var cta = hero.querySelector(".hero-copy .button");
  var eyebrow = hero.querySelector(".hero-bottom .eyebrow");
  var h3 = hero.querySelector(".hero-bottom h3");
  var latin = hero.querySelector(".hero-bottom i");
  var credit = hero.querySelector(".hero-credit");
  var prev = hero.querySelector('[aria-label="Previous species"]');
  var play = hero.querySelector('[aria-label="Play slideshow"], [aria-label="Pause slideshow"]');
  var next = hero.querySelector('[aria-label="Next species"]');
  var arrow = cta ? cta.querySelector("svg").outerHTML : "";
  var ICON_PLAY = play ? play.innerHTML : "";
  var ICON_PAUSE = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1"></rect><rect x="5" y="3" width="5" height="18" rx="1"></rect></svg>';
  var i = 0, timer = null;
  var pad = function (n) { return String(n).padStart(2, "0"); };

  // Preload the other photos so slides change smoothly.
  birds.forEach(function (b) { var p = new Image(); p.src = b.image; });

  function show(n) {
    i = (n + birds.length) % birds.length;
    var b = birds[i];
    hero.setAttribute("data-species", b.slug);
    img.src = b.image;
    img.alt = b.title;
    img.style.objectPosition = b.slug === "gyrfalcon" ? "35% 65%" : "center 38%";
    cta.href = "/article/" + b.slug;
    cta.innerHTML = "Explore " + b.title + " " + arrow;
    eyebrow.textContent = "IN FOCUS · " + pad(i + 1) + " / " + pad(birds.length);
    h3.textContent = b.title;
    latin.textContent = b.latin;
    credit.href = b.creditUrl;
    credit.textContent = "Photo: " + b.credit + " · " + (b.slug === "peregrine-falcon" ? "full photograph" : "display crop");
  }
  function setPlaying(on) {
    if (timer) { clearInterval(timer); timer = null; }
    if (on) timer = setInterval(function () { show(i + 1); }, 6500);
    play.setAttribute("aria-label", on ? "Pause slideshow" : "Play slideshow");
    play.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  }
  prev.addEventListener("click", function () { show(i - 1); });
  next.addEventListener("click", function () { show(i + 1); });
  play.addEventListener("click", function () { setPlaying(!timer); });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
})();
