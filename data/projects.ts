import type { Project } from "./types";

/**
 * Add a project by appending an object here. Optional fields (process,
 * challenges, media, links) stay hidden in the UI until you fill them in.
 * Images live in /public/images/projects/<slug>/ as WebP. `coverImage` is the
 * 2:1 card cover; `media` fills the gallery in the project dialog (add width
 * and height of each file).
 */
export const projects: Project[] = [
  {
    slug: "king-run",
    name: "King Run",
    summary: "An orthographic 3D endless runner game for mobile.",
    category: "Game Development",
    tech: ["Unity", "Blender"],
    overview:
      "An orthographic 3D endless runner game built for mobile, taken through the game development pipeline from design to development.",
    contribution: [
      "Developed an endless runner game.",
      "Implemented multiple gameplay mechanics and environmental interactions.",
      "Worked across the game development pipeline, including design and development.",
    ],
    cover: { motif: "runner", tone: "accent" },
    coverImage: "/images/projects/king-run/cover.webp",
    media: [
      { type: "image", src: "/images/projects/king-run/main-menu.webp", width: 480, height: 860, alt: "King Run main menu: the crowned prince with Play, Shop, Missions, Leaderboard and Settings buttons." },
      { type: "image", src: "/images/projects/king-run/gameplay.webp", width: 480, height: 860, alt: "King Run gameplay: the prince running down a castle courtyard collecting coins, with score and distance at the top." },
      { type: "image", src: "/images/projects/king-run/game-over.webp", width: 480, height: 860, alt: "King Run game-over: score, best score and coins collected, with Retry, Home and Share buttons." },
    ],
  },
  {
    slug: "traffic-simulator",
    name: "Traffic Simulator",
    summary:
      "A dynamic urban traffic simulation where you manage a road network as a traffic controller.",
    category: "Game Development",
    tech: ["Unity", "Blender"],
    overview:
      "A dynamic urban traffic simulation game in which the player manages a network of roads as a traffic controller.",
    contribution: [
      "Co-developed the simulation.",
      "Implemented basic traffic features.",
      "Worked with OpenStreetMap data.",
      "Focused on interactive mechanics and performance optimization.",
    ],
    cover: { motif: "network", tone: "azure" },
    coverImage: "/images/projects/traffic-simulator/cover.webp",
    media: [
      { type: "image", src: "/images/projects/traffic-simulator/overview.webp", width: 768, height: 394, alt: "Traffic Simulator: isometric view of a busy city junction with traffic-signal icons." },
      { type: "image", src: "/images/projects/traffic-simulator/traffic-dashboard.webp", width: 768, height: 363, alt: "Traffic Simulator: city view with a traffic dashboard panel showing congestion levels and alerts." },
      { type: "image", src: "/images/projects/traffic-simulator/city-map.webp", width: 768, height: 308, alt: "Traffic Simulator: top-down city map with roads radiating from a central junction." },
      { type: "image", src: "/images/projects/traffic-simulator/intersection.webp", width: 768, height: 281, alt: "Traffic Simulator: top-down four-way intersection with queued cars and lane markings." },
    ],
  },
  {
    slug: "breaking-bad-alts",
    name: "Breaking Bad Alts",
    summary:
      "A narrative choice-based game where player decisions lead to alternate endings.",
    category: "Game Development",
    tech: ["Unity", "Blender", "Inky"],
    overview:
      "A narrative choice-based game built on a branching story. Player decisions influence the story and its endings.",
    contribution: [
      "Co-developed a game based on a branching narrative.",
      "Used Inky scripts to integrate the narrative into Unity.",
      "Modelled characters.",
      "Added minigames to make the experience more immersive.",
    ],
    cover: { motif: "branches", tone: "accent" },
    coverImage: "/images/projects/breaking-bad-alts/cover.webp",
    media: [
      { type: "image", src: "/images/projects/breaking-bad-alts/main-menu.webp", width: 1024, height: 281, alt: "Breaking Bad Alts main menu: pixel-art desert scene with New Game, Continue, Settings and Quit." },
      { type: "image", src: "/images/projects/breaking-bad-alts/dialogue.webp", width: 1024, height: 221, alt: "Breaking Bad Alts dialogue: a kitchen scene with a line spoken by Walter." },
      { type: "image", src: "/images/projects/breaking-bad-alts/choices.webp", width: 1024, height: 187, alt: "Breaking Bad Alts choices: a conversation scene with four selectable responses." },
      { type: "image", src: "/images/projects/breaking-bad-alts/characters-locations.webp", width: 1024, height: 166, alt: "Breaking Bad Alts character and location select: four characters and four locations." },
      { type: "image", src: "/images/projects/breaking-bad-alts/minigame.webp", width: 1024, height: 150, alt: "Breaking Bad Alts cooking mini-game: a temperature-range task with possible outcomes." },
    ],
  },
  {
    slug: "stock-prediction-aiml",
    name: "Stock Prediction Model Using AIML",
    summary:
      "A stock forecasting model combining Prophet, LSTM and Linear Regression on Yahoo Finance data.",
    category: "AI & Machine Learning",
    tech: [
      "Python",
      "SQL",
      "CSV",
      "Yahoo Finance",
      "Prophet",
      "LSTM",
      "Linear Regression",
    ],
    overview:
      "A stock prediction model that compares multiple machine-learning approaches on market data retrieved from Yahoo Finance.",
    contribution: [
      "Developed a stock prediction model using multiple machine-learning approaches.",
      "Retrieved stock market data using Yahoo Finance.",
      "Used Prophet, LSTM and Linear Regression.",
      "Incorporated external regressors such as weekends and festival seasons.",
      "Used SQL for historical data storage.",
      "Moved to local CSV storage, which reduced the reported calculation time from approximately 30 minutes to 5 minutes.",
    ],
    cover: { motif: "forecast", tone: "azure" },
    coverImage: "/images/projects/stock-prediction-aiml/cover.webp",
    media: [
      { type: "image", src: "/images/projects/stock-prediction-aiml/dashboard.webp", width: 1280, height: 714, alt: "Stock prediction dashboard: price cards for AAPL, MSFT and S&P 500 with a forecast chart and insights panel." },
      { type: "image", src: "/images/projects/stock-prediction-aiml/predictions.webp", width: 1280, height: 714, alt: "Stock prediction: AAPL price chart with a forecast range and a forecast summary panel." },
      { type: "image", src: "/images/projects/stock-prediction-aiml/model-comparison.webp", width: 1280, height: 714, alt: "Model comparison: Prophet, LSTM and Linear Regression forecasts compared on one chart." },
      { type: "image", src: "/images/projects/stock-prediction-aiml/historical-data.webp", width: 1280, height: 714, alt: "Historical data: SQL schema, price table, CSV upload and calendar regressors timeline." },
    ],
  },
];
