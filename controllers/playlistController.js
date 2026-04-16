const PlaylistModel = require("../models/playlistModel");

const PlaylistController = {
  async getAll(req, res) {
    try {
      const playlists = await PlaylistModel.findByUserId(req.user.id);
      return res.status(200).json({ playlists });
    } catch (error) {
      console.error("Error en getAll playlists:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async create(req, res) {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res
          .status(400)
          .json({ message: "El nombre de la playlist es obligatorio" });
      }

      const newId = await PlaylistModel.create(req.user.id, name, description);
      const playlist = await PlaylistModel.findById(newId);

      return res.status(201).json({
        message: "Playlist creada correctamente",
        playlist,
      });
    } catch (error) {
      console.error("Error en create playlist:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;

      const playlist = await PlaylistModel.findById(id);
      if (!playlist) {
        return res.status(404).json({ message: "Playlist no encontrada" });
      }

      // Verificar que la playlist pertenece al usuario
      if (playlist.user_id !== req.user.id) {
        return res
          .status(403)
          .json({ message: "No tienes permiso para eliminar esta playlist" });
      }

      await PlaylistModel.delete(id);
      return res
        .status(200)
        .json({ message: "Playlist eliminada correctamente" });
    } catch (error) {
      console.error("Error en delete playlist:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },
};

module.exports = PlaylistController;
