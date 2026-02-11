const favicon = (url) =>
  `https://www.google.com/s2/favicons?domain=${encodeURIComponent(url)}&sz=128`;

export const restaurantsByCuisine = {
  american: [
    {
      name: "The Dunbar",
      desc: "Cozy Southern comfort + cute date vibe 💗",
      url: "https://www.thedunbargnv.com/",
      logo: favicon("https://www.thedunbargnv.com/"),
      img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "The Top",
      desc: "Trendy spot for a romantic night ✨",
      url: "https://www.thetopgnv.com/",
      logo: favicon("https://www.thetopgnv.com/"),
      img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "BJ’s",
      desc: "Casual + desserts + comfy vibes 🍓",
      url: "https://www.bjsrestaurants.com/locations/fl/gainesville",
      logo: favicon("https://www.bjsrestaurants.com/"),
      img: "https://images.unsplash.com/photo-1529694157871-01c10f76f7f9?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "Texas Roadhouse",
      desc: "Steaks + warm rolls = perfect 🫶",
      url: "https://www.texasroadhouse.com/",
      logo: favicon("https://www.texasroadhouse.com/"),
      img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=60",
    },
  ],

  italian: [
    {
      name: "Carrabba’s",
      desc: "Classic Italian date-night pasta 🍝",
      url: "https://locations.carrabbas.com/florida/gainesville/3021-sw-34th-street",
      logo: favicon("https://locations.carrabbas.com/"),
      img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "Olive Garden",
      desc: "Breadsticks + cozy vibes 🥖💞",
      url: "https://www.olivegarden.com/home",
      logo: favicon("https://www.olivegarden.com/"),
      img: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "Pomodoro Cafe",
      desc: "Local favorite + sweet atmosphere 🍅",
      url: "https://pomodorocafe.com/",
      logo: favicon("https://pomodorocafe.com/"),
      img: "https://images.unsplash.com/photo-1521389508051-d7ffb5dc8e8f?auto=format&fit=crop&w=1200&q=60",
    },
  ],

  asian: [
    {
      name: "Mattari",
      desc: "Japanese comfort food + cute plates 🍜",
      url: "https://mattaridindinghousefl.kwickmenu.com/",
      logo: favicon("https://mattaridindinghousefl.kwickmenu.com/"),
      img: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "Dragonfly",
      desc: "Modern fusion + romantic lighting ✨",
      url: "https://www.dragonflyrestaurants.com/gainesville-florida/",
      logo: favicon("https://www.dragonflyrestaurants.com/"),
      img: "https://images.unsplash.com/photo-1529694157872-4b3d5e7bde8a?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "Momoyaki",
      desc: "Japanese street food + fun bites 🍡",
      url: "https://momoyaki.com/",
      logo: favicon("https://momoyaki.com/"),
      img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=60",
    },
    {
      name: "Sohao",
      desc: "Chinese favorites for a cozy date 🧋",
      url: "https://order.sohaocafe.com/menu",
      logo: favicon("https://order.sohaocafe.com/"),
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=60",
    },
  ],

  other: [],
};
