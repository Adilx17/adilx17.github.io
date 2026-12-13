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
  var AR = document.documentElement.lang === "ar";
  var AR_TITLES = { "gyrfalcon": "صقر الجير", "peregrine-falcon": "الشاهين", "saker-falcon": "الصقر الحر", "lanner-falcon": "الصقر الوكري", "asian-houbara": "الحبارى الآسيوية", "african-houbara": "حبارى شمال أفريقيا" };
  if (AR) birds.forEach(function (b) { b.title = AR_TITLES[b.slug]; });
  var T = AR
    ? { explore: "اكتشف ", focus: "في الواجهة · ", photo: "الصورة: ", full: "الصورة كاملة", crop: "قصّ للعرض", play: "تشغيل العرض", pause: "إيقاف العرض مؤقتًا", base: "/ar/article/" }
    : { explore: "Explore ", focus: "IN FOCUS · ", photo: "Photo: ", full: "full photograph", crop: "display crop", play: "Play slideshow", pause: "Pause slideshow", base: "/article/" };
  var hero = document.querySelector("section.hero");
  if (!hero) return;
  var img = hero.querySelector(".hero-image");
  var cta = hero.querySelector(".hero-copy .button");
  var eyebrow = hero.querySelector(".hero-bottom .eyebrow");
  var h3 = hero.querySelector(".hero-bottom h3");
  var latin = hero.querySelector(".hero-bottom i");
  var credit = hero.querySelector(".hero-credit");
  var prev = hero.querySelector(".hero-controls button:nth-child(1)");
  var play = hero.querySelector(".hero-controls button:nth-child(2)");
  var next = hero.querySelector(".hero-controls button:nth-child(3)");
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
    cta.href = T.base + b.slug;
    cta.innerHTML = T.explore + b.title + " " + arrow;
    eyebrow.textContent = T.focus + pad(i + 1) + " / " + pad(birds.length);
    h3.textContent = b.title;
    latin.textContent = b.latin;
    credit.href = b.creditUrl;
    credit.textContent = T.photo + b.credit + " · " + (b.slug === "peregrine-falcon" ? T.full : T.crop);
  }
  function setPlaying(on) {
    if (timer) { clearInterval(timer); timer = null; }
    if (on) timer = setInterval(function () { show(i + 1); }, 6500);
    play.setAttribute("aria-label", on ? T.pause : T.play);
    play.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  }
  prev.addEventListener("click", function () { show(i - 1); });
  next.addEventListener("click", function () { show(i + 1); });
  play.addEventListener("click", function () { setPlaying(!timer); });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
})();
