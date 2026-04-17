require("dotenv").config();

const DEEZER_BASE_URL = "https://api.deezer.com";

const DeezerController = {
  async searchArtists(req, res) {
    try {
      const { q } = req.query;

      if (!q) {
        return res
          .status(400)
          .json({ message: "El parámetro de búsqueda es obligatorio" });
      }

      const url = `${DEEZER_BASE_URL}/search/artist?q=${encodeURIComponent(q)}&limit=20`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      console.error("Error en searchArtists:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async getArtistTopTracks(req, res) {
    try {
      const { id } = req.params;

      const url = `${DEEZER_BASE_URL}/artist/${id}/top?limit=20`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      console.error("Error en getArtistTopTracks:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async getGenres(req, res) {
    try {
      const url = `${DEEZER_BASE_URL}/genre`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();

      // Filtramos el género "All" (id 0) porque no tiene artistas útiles
      const genres = data.data.filter((g) => g.id !== 0);
      return res.status(200).json({ data: genres });
    } catch (error) {
      console.error("Error en getGenres:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async getGenreArtists(req, res) {
    try {
      const { id } = req.params;

      // Usamos el nombre del género como búsqueda de texto
      const url = `${DEEZER_BASE_URL}/search/artist?q=${encodeURIComponent(id)}&limit=20`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      console.error("Error en getGenreArtists:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async getArtistById(req, res) {
    try {
      const { id } = req.params;
      const url = `${DEEZER_BASE_URL}/artist/${id}`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      console.error("Error en getArtistById:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async getRelatedArtists(req, res) {
    try {
      const { id } = req.params;
      const url = `${DEEZER_BASE_URL}/artist/${id}/related`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      console.error("Error en getRelatedArtists:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async getTrackPreview(req, res) {
    try {
      const { id } = req.params;
      const url = `${DEEZER_BASE_URL}/track/${id}`;
      const response = await fetch(url);

      if (!response.ok) {
        return res
          .status(502)
          .json({ message: "Error al conectar con Deezer" });
      }

      const data = await response.json();
      return res.status(200).json({ preview: data.preview });
    } catch (error) {
      console.error("Error en getTrackPreview:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },
};

module.exports = DeezerController;
