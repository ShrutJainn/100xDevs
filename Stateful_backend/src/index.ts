import { games } from "./store.js";
import { startLogger } from "./logger.js";

startLogger();

setInterval(() => {
  games.push({
    whitePlayer: "harkirat",
    blackPlayer: "jaskirat",
    moves: [],
  });
}, 5000);
