const express = require("express");
const PlaylistController = require("../controllers/playlistController");
const SongController = require("../controllers/songController");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// Todas las rutas de playlists requieren token
router.use(verifyToken);

router.get("/", PlaylistController.getAll);
router.post("/", PlaylistController.create);
router.delete("/:id", PlaylistController.delete);
router.get("/:id/songs", SongController.getSongs);
router.post("/:id/songs", SongController.addSong);
router.delete("/:id/songs/:songId", SongController.deleteSong);

module.exports = router;
