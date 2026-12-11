const films = [
  {
    slug: "2001-a-space-odyssey",
    title: "2001: A Space Odyssey",
    visualClass: "visual-2001",
    artwork: ["monolith"],
    poster: "assets/2001.png",
    director: "Stanley Kubrick",
    year: "1968",
    country: "UK/USA",
    runtime: "149 min",
    summary: "Part documentary, part cosmic riddle, tracing humanity from its origins to its potential demise.",
    gallery: [
      ["assets/2001-discovery.png", "Film still of Discovery One from 2001: A Space Odyssey"],
      ["assets/2001-spacecraft.jpg", "Film still of an astronaut aboard Discovery One"],
      ["assets/2001-monolith.jpg", "Monolith display inspired by 2001: A Space Odyssey"],
      ["assets/2001-ape.jpg", "Ape costume display from a 2001: A Space Odyssey exhibition"],
    ],
  },
  {
    slug: "solaris",
    title: "Solaris (Солярис)",
    visualClass: "visual-solaris",
    artwork: ["solar-object"],
    poster: "assets/solaris.jpg",
    director: "Andrei Tarkovsky",
    year: "1972",
    country: "Soviet Union",
    runtime: "167 min",
    summary: "Tarkovsky’s masterpiece sends a scientist to the far reaches of space, but finds that what he left behind has followed him there.",
    gallery: [],
  },
  {
    slug: "cosmic-zoom-powers-of-ten",
    title: "Cosmic Zoom + Powers of Ten + Wanderers",
    visualClass: "visual-shorts",
    artwork: ["scale-mark scale-one", "scale-mark scale-two", "scale-mark scale-three"],
    poster: "assets/powers-of-ten.png",
    director: "Eva Szasz / Charles and Ray Eames / Erik Wernquist",
    year: "1968 / 1977 / 2014",
    country: "Canada / United States / Sweden",
    runtime: "8 min / 9 min / 4 min",
    summary: "Cosmic Zoom begins with a boy rowing down a quiet river with his dog.",
    gallery: [
      ["assets/shorts-hubble.jpg", "Hubble image of a distant galaxy cluster, echoing the shorts' cosmic scale"],
    ],
  },
  {
    slug: "moon",
    title: "Moon",
    visualClass: "visual-moon",
    artwork: ["moon-disc", "moon-horizon"],
    poster: "assets/moon.jpg",
    director: "Duncan Jones",
    year: "2009",
    country: "United Kingdom",
    runtime: "97 min",
    summary: "On the far side of the Moon, Sam Bell is nearly finished.",
    gallery: [
      ["assets/moon-duncan-2.jpg", "Duncan Jones at the Moon premiere"],
      ["assets/moon-rockwell-full.jpg", "Sam Rockwell Moon portrait"],
    ],
  },
  {
    slug: "interstellar",
    title: "Interstellar",
    visualClass: "visual-interstellar",
    artwork: ["black-hole"],
    poster: "assets/interstellar.jpg",
    director: "Christopher Nolan",
    year: "2014",
    country: "UK/USA",
    runtime: "169 min",
    summary: "In a few decades, Earth is dying slowly.",
    gallery: [
      ["assets/interstellar-space.png", "Film still from Interstellar's cornfield sequence"],
      ["assets/interstellar-blackhole.png", "Film still of the black hole Gargantua in Interstellar"],
    ],
  },
  {
    slug: "ten-years",
    title: "Ten Years (十年)",
    visualClass: "visual-ten-years",
    artwork: ["ten-grid"],
    poster: "assets/ten-years.jpg",
    director: "Kwok Zune, Wong Fei-pang, Jevons Au, Chow Kwun-wai, Ng Ka-leung",
    year: "2015",
    country: "Hong Kong · Cantonese",
    runtime: "104 min",
    summary: "Ten Years is an anthology of five short films that take audiences to Hong Kong in 2025.",
    gallery: [],
  },
  {
    slug: "the-wandering-earth",
    title: "The Wandering Earth (流浪地球)",
    visualClass: "visual-wandering",
    artwork: ["earth-disc", "engine-line"],
    poster: "assets/wandering-earth.jpg",
    director: "Frant Gwo",
    year: "2019",
    country: "China · Mandarin",
    runtime: "125 min",
    summary: "Why abandon home when you can take it with you? China’s thrilling landmark blockbuster pushes the entire planet out of the solar system.",
    gallery: [],
  },
  {
    slug: "david-attenborough-a-life-on-our-planet",
    title: "David Attenborough: A Life on Our Planet",
    visualClass: "visual-apollo",
    artwork: ["apollo-moon", "apollo-trail"],
    poster: "assets/attenborough-life.jpg",
    director: "Alastair Fothergill, Jonnie Hughes, Keith Scholey",
    year: "2020",
    country: "United Kingdom",
    runtime: "83 min",
    summary: "After a lifetime spent exploring every corner of the Earth, the world's most beloved naturalist delivers a final, urgent message about the only home we have.",
    gallery: [
      ["assets/alop-pripyat-residential.jpg", "Location reference, not a film still: abandoned residential building in Pripyat, the city where the film opens", "Photo by Suicasmo · resized", "https://commons.wikimedia.org/wiki/File:Buildings_in_Pripyat_20190504-1.jpg", "https://creativecommons.org/licenses/by-sa/4.0/"],
      ["assets/alop-pripyat-cultural-center.jpg", "Location reference, not a film still: abandoned Palace of Culture in Pripyat", "Photo by Suicasmo · resized", "https://commons.wikimedia.org/wiki/File:Buildings_in_Pripyat_20190504-2.jpg", "https://creativecommons.org/licenses/by-sa/4.0/"],
      ["assets/alop-congo-rainforest.jpg", "Habitat reference, not a film still: flooded rainforest in Nouabalé-Ndoki National Park", "Photo by JosepMGracia · resized", "https://commons.wikimedia.org/wiki/File:Flooded_rainforest_in_the_Black_Forest,_Nouabal%C3%A9-Ndoki_National_Park.jpg", "https://creativecommons.org/licenses/by-sa/4.0/"],
    ],
  },
];

const filmPage = document.querySelector(".film-page");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".film-card").forEach((card) => {
  const slug = card.getAttribute("href").match(/film=([^&]+)/)?.[1];
  const film = films.find((entry) => entry.slug === slug);

  if (!film) {
    return;
  }

  const meta = document.createElement("p");
  meta.className = "card-meta";
  meta.textContent = `${film.director} · ${film.year} · ${film.country} · ${film.runtime}`;

  const summary = card.querySelector(".card-summary");
  summary.textContent = film.summary;
  summary.prepend(meta);
});

const getHashTarget = (hash) => {
  const target = document.querySelector(hash);

  if (!target) {
    return null;
  }

  if (target.id === "top") {
    return target.querySelector(".hero") || target;
  }

  if (target.id === "introduction") {
    return target;
  }

  if (target.id === "program") {
    return target.querySelector(".section-heading") || target;
  }

  return target;
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = getHashTarget(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    window.history.pushState(null, "", link.getAttribute("href"));
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  });
});

const scrollToHashTarget = () => {
  const target = getHashTarget(window.location.hash);

  if (target) {
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
  }
};

window.addEventListener("pageshow", () => {
  if (window.location.hash) {
    scrollToHashTarget();
  }
});

if (filmPage) {
  const slug = new URLSearchParams(window.location.search).get("film");
  const film = films.find((entry) => entry.slug === slug);

  if (!film) {
    document.querySelector("#film-page-title").textContent = "Film not found";
    document.title = "Film not found | Pale Blue Dot";
  } else {
    const index = films.indexOf(film);
    const cover = document.querySelector(".film-cover-art");
    const coverIndex = document.createElement("span");

    document.querySelector("#film-page-title").textContent = film.title;
    const position = film.slug === "david-attenborough-a-life-on-our-planet" ? 8 : index + 1;
    document.querySelector(".film-page-index").textContent = `Film ${String(position).padStart(2, "0")} / 08`;
    document.querySelector(".cover-index").textContent = `${String(position).padStart(2, "0")} / 08`;
    document.title = `${film.title} | Pale Blue Dot`;

    cover.classList.add(film.visualClass);
    const coverPoster = document.querySelector(".film-cover-poster");
    coverPoster.src = film.poster;
    coverPoster.alt = `${film.title} poster or film artwork`;
    coverIndex.className = "visual-index";
    coverIndex.textContent = String(index + 1).padStart(2, "0");
    cover.append(coverIndex);

    const metaValues = [
      document.querySelectorAll(".film-meta dd")[0],
      document.querySelectorAll(".film-meta dd")[1],
      document.querySelectorAll(".film-meta dd")[2],
      document.querySelectorAll(".film-meta dd")[3],
    ];
    [film.director, film.year, film.country, film.runtime].forEach((value, metaIndex) => {
      metaValues[metaIndex].textContent = value;
    });

    const writingSpaces = document.querySelectorAll(".writing-space");

    const createGallery = (images) => {
      const gallery = document.createElement("div");
      gallery.className = "film-gallery";
      gallery.setAttribute("aria-label", "Film and archive images");

      images.forEach(([src, alt, credit, creditUrl, licenseUrl], index) => {
        const figure = document.createElement("figure");
        figure.className = "film-gallery-card";
        figure.style.setProperty("--gallery-angle", `${index % 2 === 0 ? -3 : 4}deg`);
        const image = document.createElement("img");
        image.src = src;
        image.alt = alt;
        figure.append(image);
        if (credit && creditUrl) {
          const caption = document.createElement("figcaption");
          caption.append(document.createTextNode(`${credit} · `));
          const source = document.createElement("a");
          source.href = creditUrl;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          source.textContent = "source";
          const license = document.createElement("a");
          license.href = licenseUrl;
          license.target = "_blank";
          license.rel = "noopener noreferrer";
          license.textContent = "CC BY-SA 4.0";
          caption.append(source, document.createTextNode(" · "), license);
          figure.append(caption);
        }
        gallery.append(figure);
      });

      return gallery;
    };

    if (film.gallery?.length) {
      const firstGallery = createGallery(film.gallery.slice(0, 2));
      writingSpaces[0].insertAdjacentElement("afterend", firstGallery);
      if (film.gallery.length > 2) {
        const secondGallery = createGallery(film.gallery.slice(2));
        writingSpaces[1].insertAdjacentElement("afterend", secondGallery);
      }
    }

    if (film.slug === "2001-a-space-odyssey") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "Part documentary, part cosmic riddle, tracing humanity from its origins to its potential demise. Kubrick’s voyage remains the most audacious film ever about our home among the stars. The prehistoric African plains are scorched and silent. A tribe of early humans wakes to find a black monolith standing, with exact 1:4:9 proportions (the squares of 1, 2 and 3). Nothing will be the same again. Millions of years later, scientists dig up a similar item under the lunar surface, and it fires a signal toward Jupiter. The spacecraft <em>Discovery One</em> launches in pursuit with two astronauts, three sleeping crewmates and HAL 9000, a computer whose glowing red eye watches every corridor. As the ship drifts deeper into the void, the mission’s real purpose begins to be bent out of shape.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "This is where the genre starts. Kubrick tells the story through visuals rather than dialogue, as there is no speech for the first twenty-five minutes. The most famous match cut in history jumps millions of years in a single frame: a bone thrown in the air magically becomes a spacecraft in orbit. His one-point-perspective compositions make the spaceship interiors feel tight and constrained, and his sound design is radical too. Space is extremely silent, so on a spacewalk all we hear is the constant, repetitive breathing of the astronaut. Released eight months before Apollo 8’s <em>Earthrise</em> photograph, it is a film of a civilization about to look back at its own planet for the first time.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Did you know?";
      const triviaList = document.createElement("ul");
      [
        "It brought Kubrick the only Oscar of his career, for Best Visual Effects.",
        "Carl Sagan advised that any alien shown on screen would look fake. Kubrick agreed, and we never see them.",
        "The rotating centrifuge set was built by a British aircraft engineering firm. It turned like a giant hamster wheel while the actors walked inside.",
      ].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        triviaList.append(li);
      });

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaList);
    } else if (film.slug === "ten-years") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "<em>Ten Years</em> is an anthology of five short films that take audiences to Hong Kong in 2025. Each is by a different director and is a foray into a different element of everyday life. Two small-time crooks are hired for a job they do not fully understand. A couple catalogues ordinary objects like museum specimens. A taxi driver finds that his own language may not be enough to make a living. An act of protest shakes up the city. A shopkeeper discovers that some ordinary words are not safe to use anymore. No rockets, aliens or special effects here. But home is still central, quietly transforming into something else.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "This is the festival’s most different entry. Home leaves the citizens of Hong Kong as they stand in it. It is the other sci-fi films stripped down to their purest form of realism, speculative fiction about our own world. Even though it doesn’t have the fast action of Hong Kong cinema, it captures its constraints through the familiar streets and plain lighting. It captures the essence of Hong Kong just by being in the streets. Even more, audiences can judge how right the film was as its future is no longer the future. Maybe with a trip to Hong Kong you can judge whether or not the film got its predictions right. In a festival about realism, this film is uniquely checkable. <em>Ten Years</em> gives the same change that Cooper felt in <em>Interstellar</em> without a spaceship: the city the characters live in is a place they no longer recognize.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Trivia";
      const triviaParagraph = document.createElement("p");
      triviaParagraph.innerHTML = "It was made for about HK$500,000 and won Best Film at the 2016 Hong Kong Film Awards. Mainland Chinese outlets reportedly dropped their broadcast of that year’s ceremony.";

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaParagraph);
    } else if (film.slug === "solaris") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "Tarkovsky’s masterpiece sends a scientist to the far reaches of space, but finds that what he left behind has followed him there. Psychologist Kris Kelvin spends his last day on Earth at his father’s country house, among the reeds, rain and still water. Tomorrow, he departs to a research station orbiting a planet covered by a vast, potentially thinking ocean. Decades of studies have resulted in contradictions. When Kelvin arrives, the corridors are constricted and dim. The remaining scientists are withdrawn and mentally exhausted. One crew member is missing. Then, one morning, he finds his wife Hari sitting beside him. But she died ten years ago. Tarkovsky’s film is a ghost story, a love story, and a foray into the limits of knowledge.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "<em>2001</em> looks outward toward the stars, but <em>Solaris</em> focuses inward on the human. The alien ocean answers the scientists’ inquiries with their own memories from home. Unhurried long takes ask us to inhabit time instead of watching it pass, and the camera drifts through rooms like someone remembering them. The film shifts between color and monochrome like it is passing between the present and a past memory. Even though this film is from the 1970s, it is an extremely experimental film describing homesick astronauts, demonstrating how everyone longs painfully for Earth.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Did you know?";
      const triviaList = document.createElement("ul");
      [
        "Tarkovsky shot the famous “city of the future” sequence on real elevated expressways in Tokyo.",
        "Lem reportedly complained that Tarkovsky had made Crime and Punishment instead.",
        "It won the Grand Prix at Cannes in 1972, the same year Apollo 17 photographed the Blue Marble.",
      ].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        triviaList.append(li);
      });

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaList);
    } else if (film.slug === "cosmic-zoom-powers-of-ten") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "<em>Cosmic Zoom</em> begins with a boy rowing down a quiet river with his dog. Then the camera zooms out, slowly into what you anticipate may be an extreme long shot. Then it just continues, out of the city, beyond the Earth, out of the solar system, and into distant galaxies. Then suddenly, it falls back all the way into the boy’s hand. Nine years later, <em>Powers of Ten</em> begins on a picnic blanket, and every ten seconds the shot widens by a scale of ten. Soon enough, we are looking at distant galaxies. Then, the film reverses course and dives into a single atom. Together with <em>Wanderers</em>, these short films capture the essence of our universe and imagine humanity’s future within it.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this program";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "These films both have no plot, no characters, no showy spectacle at all. Each one is built on one formal concept: a single continuous zoom that demonstrates the sheer scale of science. <em>Cosmic Zoom</em> uses hand-crafted imagery and no dialogue at all, leaving audiences alone with the images and the music. <em>Powers of Ten</em> adds an on-screen counter showing each order of magnitude that has passed and a calm narration explaining each layer. Both films go all the way out and then zoom all the way back in, beautifully demonstrating our central idea that the farther we travel, the more we yearn to look back at our home.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Trivia";
      const triviaParagraph = document.createElement("p");
      triviaParagraph.innerHTML = "<em>Cosmic Zoom</em> and <em>Powers of Ten</em> were inspired by Kees Boeke’s 1957 book <em>Cosmic View</em>. <em>Powers of Ten</em> was sponsored by IBM and added to the U.S. National Film Registry in 1998.";

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaParagraph);

      const wanderersSection = document.querySelector(".shorts-addon");
      const wanderersTitle = document.createElement("h2");
      wanderersTitle.textContent = "Wanderers";
      const wanderersMeta = document.createElement("p");
      wanderersMeta.className = "shorts-addon-meta";
      wanderersMeta.textContent = "Director Erik Wernquist · Narrator Carl Sagan · Music Cristian Sandquist · Sweden · 2014 · 4 min · English";
      const wanderersTagline = document.createElement("p");
      wanderersTagline.className = "shorts-addon-tagline";
      wanderersTagline.textContent = "Carl Sagan’s voice guides humanity’s next great migration across real worlds in our own solar system.";
      const wanderersDescription = document.createElement("p");
      wanderersDescription.innerHTML = "<em>Wanderers</em> is a four-minute journey through our future. It begins with explorers flying and drifting through the solar system. It visits Mars, Saturn, Jupiter and many other worlds. Its imagery of human activity in foreign places is based on existing ideas, backed by narration from Carl Sagan’s <em>Pale Blue Dot</em>.";
      wanderersSection.append(wanderersTitle, wanderersMeta, wanderersTagline, wanderersDescription);
      wanderersSection.hidden = false;
    } else if (film.slug === "moon") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "On the far side of the Moon, Sam Bell is nearly finished. For three years he has worked alone at Sarang, a mining base harvesting helium-3, the clean fuel that now powers life back on Earth. He is only accompanied by a few houseplants, recorded video messages from his wife, and GERTY, a soft-spoken robot with a cartoonish digital face. His satellite means no calls home. With just two weeks left, Sam talks to his plants and dreams of holding his daughter for the first time. Then a routine drive out to one of the harvesters goes badly wrong, and the base begins to reveal things that Sam was never supposed to see.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "<em>Moon</em> imagines the future of space as a vast gold mine of endless resources. It becomes a job rather than an adventure. The station’s sterile white interiors deliberately reference <em>2001</em>. The film shows the base as enclosed and claustrophobic, constraining Sam as he continues his tasks. Yet outside, Sam is extremely tiny, demonstrating the vastness of space. This film is about the yearning to go home and interact with other humans. It fits perfectly within the festival: despite the vastness of space, Sam’s only desire is to return home.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Did you know?";
      const triviaList = document.createElement("ul");
      [
        "Shooting took 33 intense days at Shepperton Studios, on the same soundstage where Ridley Scott filmed Alien nearly thirty years earlier.",
        "Every lunar exterior was created with model miniatures, a technique associated with 1970s and 1980s filmmaking.",
      ].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        triviaList.append(li);
      });

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaList);
    } else if (film.slug === "interstellar") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "In a few decades, Earth is dying slowly. Humanity has traded dreams of true spaceflight for survival. Crops are being consumed by disease, and dust storms swallow the planet repeatedly. Cooper, a former NASA pilot turned corn farmer, raises his son and curious daughter Murph in a farmhouse where dust settles on everything every day, as if it has been sitting for a hundred years. When a strange pattern in the dust leads him to NASA’s last secret base, Cooper is offered an impossible mission: fly through a wormhole near Saturn and find humanity a new home. The movie is bold and staggering in scale, but above all, it places family at the center of brutal physics equations.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "This is the film that inspired the festival’s theme in the first place. It is built on physicist Kip Thorne’s verification that the black holes and wormholes follow Einstein’s theories. Nolan planted hundreds of acres of corn to make the scale feel wild, and IMAX imagery combined with projected space scenes outside the cockpit simulator windows gave the actors genuine reactions. Nolan also uses parallel editing between Cooper in space and his children aging at a much faster rate—Cooper experiences roughly one hour as seven years. Hans Zimmer’s church-organ score gives the film extraordinary weight.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Did you know?";
      const triviaList = document.createElement("ul");
      [
        "The visual effects team wrote new software to simulate light bending around a black hole. The results were accurate enough to be published in peer-reviewed physics journals.",
        "Nolan planted about 500 acres of real corn in Alberta, Canada, for the farm scenes and reportedly sold the harvest at a profit.",
        "It won the Oscar for Best Visual Effects, 46 years after 2001 took the same award.",
      ].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        triviaList.append(li);
      });

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaList);
    } else if (film.slug === "the-wandering-earth") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "Why abandon home when you can take it with you? China’s thrilling landmark blockbuster pushes the entire planet out of the solar system. The Sun is dying and will swallow the inner planets soon. Humanity has built ten thousand engines to drive itself on a 2,500-year journey to a new star. It is humanity’s greatest engineering achievement. Most of the population lives in vast underground cities. But, as young Liu Qi sneaks up to the icy surface with his adopted sister, they are caught up in a desperate rescue mission as Earth is on course to collide with Jupiter. Can they keep the engines alive and keep the planet on course?";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "Many other films in the festival try to leave Earth when challenges arise. <em>The Wandering Earth</em> refuses to leave at all. Hollywood often sends lone heroes off to find a new world of prosperous life, but here survival is a task for all of humanity. This is quite a contrast in cultural values and makes the film a striking contrast with <em>Interstellar</em>. Nonetheless, its design is still breathtaking. The planetary engines, Jupiter and China’s hyper-modern skylines are all jaw-dropping. Like the bases and stations in space, humanity is drifting through the vastness of space but constrained by the underground bunkers.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Trivia";
      const triviaParagraph = document.createElement("p");
      triviaParagraph.innerHTML = "It earned roughly $700 million worldwide and is widely credited with launching China’s sci-fi blockbuster era. Netflix bought its international rights. It is adapted from Liu Cixin’s short story of the same name.";

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaParagraph);
    } else if (film.slug === "david-attenborough-a-life-on-our-planet") {
      const synopsisHeading = document.createElement("h2");
      synopsisHeading.textContent = "Synopsis";
      const synopsisParagraph = document.createElement("p");
      synopsisParagraph.innerHTML = "David Attenborough stands alone in Pripyat, near Chernobyl, where empty apartments have been left until the eternity of time. From this haunted starting point, Attenborough looks back at more than sixty years of his travels across the planet. He goes through the reefs, rainforests and savannahs he first filmed as a young man, and the slow changes that have unfolded since then. Part memoir, part warning for the future, it is one of the most personal films about the natural world ever made. Archival footage from his earliest travels is contrasted with breathtaking new photography from around the world.";

      const whyHeading = document.createElement("h2");
      whyHeading.textContent = "Why this film";
      const whyParagraph = document.createElement("p");
      whyParagraph.innerHTML = "Every other film in this festival flies away from Earth to try and understand it more: it is speculative and mostly set in the future. Right now, we can only observe from the surface. <em>A Life on Our Planet</em> never leaves at all; it is a reflection of our home, from our home. The opening, set in the deserted streets of Pripyat, is a mise-en-scène of home abandoned, an eerie real-world echo of <em>Ten Years</em>. Many other films show the journey away from Earth, and this is exactly what they are looking back at. This is home. This is the final entry of the festival: there are no new planets, no new wormholes, just an urgent case for what we already have. This is the Pale Blue Dot seen up close.";

      const triviaHeading = document.createElement("h2");
      triviaHeading.textContent = "Did you know?";
      const triviaList = document.createElement("ul");
      [
        "Attenborough has been broadcasting about nature since the 1950s, yet this was his first feature film. He made it in his mid-nineties.",
        "He calls the film his “witness statement,” and its on-screen figures for 2020 show 7.8 billion people, 415 ppm of carbon and 35% of the world’s wilderness remaining.",
      ].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        triviaList.append(li);
      });

      writingSpaces[0].prepend(synopsisHeading, synopsisParagraph);
      writingSpaces[1].prepend(whyHeading, whyParagraph);
      writingSpaces[2].prepend(triviaHeading, triviaList);
    }

  }
}

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  const revealTargets = document.querySelectorAll(
    ".site-header, .hero-content, .hero-footer, .introduction-heading, .introduction-copy, .earth-portraits, .section-heading, .film-card .card-copy, .film-card .visual-index, .curator-label, .curator-content, .site-footer, .film-page-header, .cover-caption, .film-intro, .writing-section, .next-film-link",
  );

  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");
    revealObserver.observe(target);
  });
}

const program = document.querySelector(".program");

if (program && !reduceMotion) {
  const panels = [
    document.querySelector(".hero"),
    document.querySelector(".festival-introduction"),
    document.querySelector(".earth-portraits"),
    document.querySelector(".section-heading"),
    ...document.querySelectorAll(".film-card"),
    document.querySelector(".curator"),
    document.querySelector(".site-footer"),
  ].filter(Boolean);
  let wheelLocked = false;
  let currentTargetIndex = null;
  let unlockTimer = null;

  const getNearestPanelIndex = () => panels.reduce((nearestIndex, panel, index) => {
    const nearestPanel = panels[nearestIndex];
    const panelRect = panel.getBoundingClientRect();
    const nearestRect = nearestPanel.getBoundingClientRect();
    const panelDistance = Math.abs(panelRect.top + panelRect.height / 2 - window.innerHeight / 2);
    const nearestDistance = Math.abs(nearestRect.top + nearestRect.height / 2 - window.innerHeight / 2);
    return panelDistance < nearestDistance ? index : nearestIndex;
  }, 0);

  const scrollToPanel = (index) => {
    if (unlockTimer !== null) {
      window.clearTimeout(unlockTimer);
    }

    currentTargetIndex = index;
    wheelLocked = true;
    panels[index].scrollIntoView({ behavior: "smooth", block: "center" });
    unlockTimer = window.setTimeout(() => {
      wheelLocked = false;
      currentTargetIndex = null;
      unlockTimer = null;
    }, 650);
  };

  window.addEventListener("wheel", (event) => {
    if (event.ctrlKey || Math.abs(event.deltaY) < 20) {
      return;
    }

    if (event.deltaY > 0) {
      if (wheelLocked) {
        window.clearTimeout(unlockTimer);
        window.scrollTo({ top: window.scrollY, behavior: "instant" });
        wheelLocked = false;
        currentTargetIndex = null;
        unlockTimer = null;
      }

      return;
    }

    if (wheelLocked) {
      event.preventDefault();

      if (event.deltaY < 0 && currentTargetIndex !== null) {
        scrollToPanel(Math.max(0, currentTargetIndex - 1));
      }

      return;
    }

    const activeIndex = getNearestPanelIndex();
    const activeRect = panels[activeIndex].getBoundingClientRect();
    const centerOffset = activeRect.top + activeRect.height / 2 - window.innerHeight / 2;
    const targetIndex = Math.abs(centerOffset) < 80 ? activeIndex - 1 : activeIndex;

    if (targetIndex < 0) {
      return;
    }

    event.preventDefault();
    scrollToPanel(targetIndex);
  }, { passive: false });
}
