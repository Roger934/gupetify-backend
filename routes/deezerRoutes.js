const express = require("express");
const DeezerController = require("../controllers/deezerController");

const router = express.Router();

router.get("/search", DeezerController.searchArtists);
router.get("/artist/:id/top", DeezerController.getArtistTopTracks);

// Nuevos endpoints de géneros
router.get("/genres", DeezerController.getGenres);
router.get("/genre/:id/artists", DeezerController.getGenreArtists);

router.get("/artist/:id", DeezerController.getArtistById);
router.get("/artist/:id/related", DeezerController.getRelatedArtists);
router.get("/track/:id/preview", DeezerController.getTrackPreview);

module.exports = router;
