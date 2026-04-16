const SongModel = require("../models/songModel");
const PlaylistModel = require("../models/playlistModel");

const SongController = {
  async getSongs(req, res) {
    try {
      const { id } = req.params;

      const playlist = await PlaylistModel.findById(id);
      if (!playlist) {
        return res.status(404).json({ message: "Playlist no encontrada" });
      }

      if (playlist.user_id !== req.user.id) {
        return res
          .status(403)
          .json({ message: "No tienes permiso para ver esta playlist" });
      }

      const songs = await SongModel.findByPlaylistId(id);
      return res.status(200).json({ songs });
    } catch (error) {
      console.error("Error en getSongs:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async addSong(req, res) {
    try {
      const { id } = req.params;
      const {
        deezer_id,
        title,
        artist_name,
        album_title,
        preview_url,
        cover_url,
        duration,
      } = req.body;

      if (!deezer_id || !title || !artist_name || !preview_url) {
        return res
          .status(400)
          .json({ message: "Faltan campos obligatorios de la canción" });
      }

      const playlist = await PlaylistModel.findById(id);
      if (!playlist) {
        return res.status(404).json({ message: "Playlist no encontrada" });
      }

      if (playlist.user_id !== req.user.id) {
        return res
          .status(403)
          .json({ message: "No tienes permiso para modificar esta playlist" });
      }

      const newId = await SongModel.add(id, {
        deezer_id,
        title,
        artist_name,
        album_title,
        preview_url,
        cover_url,
        duration,
      });

      return res.status(201).json({
        message: "Canción agregada correctamente",
        song: {
          id: newId,
          deezer_id,
          title,
          artist_name,
          album_title,
          preview_url,
          cover_url,
          duration,
        },
      });
    } catch (error) {
      // Manejar duplicado (misma canción en la misma playlist)
      if (error.code === "ER_DUP_ENTRY") {
        return res
          .status(409)
          .json({ message: "La canción ya está en esta playlist" });
      }
      console.error("Error en addSong:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async deleteSong(req, res) {
    try {
      const { id, songId } = req.params;

      const playlist = await PlaylistModel.findById(id);
      if (!playlist) {
        return res.status(404).json({ message: "Playlist no encontrada" });
      }

      if (playlist.user_id !== req.user.id) {
        return res
          .status(403)
          .json({ message: "No tienes permiso para modificar esta playlist" });
      }

      const affected = await SongModel.delete(songId, id);
      if (!affected) {
        return res
          .status(404)
          .json({ message: "Canción no encontrada en esta playlist" });
      }

      return res
        .status(200)
        .json({ message: "Canción eliminada correctamente" });
    } catch (error) {
      console.error("Error en deleteSong:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },
};

module.exports = SongController;
