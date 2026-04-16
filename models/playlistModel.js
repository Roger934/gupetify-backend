const db = require("../config/db");

const PlaylistModel = {
  async findByUserId(userId) {
    // Primero obtenemos las playlists
    const [playlists] = await db.execute(
      `SELECT p.id, p.name, p.description, p.created_at,
            COUNT(ps.id) AS song_count
     FROM playlists p
     LEFT JOIN playlist_songs ps ON ps.playlist_id = p.id
     WHERE p.user_id = ?
     GROUP BY p.id
     ORDER BY p.created_at DESC`,
      [userId],
    );

    // Para cada playlist obtenemos las primeras 4 portadas
    for (const playlist of playlists) {
      const [covers] = await db.execute(
        `SELECT cover_url FROM playlist_songs
       WHERE playlist_id = ?
       ORDER BY added_at ASC
       LIMIT 4`,
        [playlist.id],
      );
      playlist.covers = covers.map((c) => c.cover_url);
    }

    return playlists;
  },

  async findById(id) {
    const [rows] = await db.execute("SELECT * FROM playlists WHERE id = ?", [
      id,
    ]);
    return rows[0] || null;
  },

  async create(userId, name, description) {
    const [result] = await db.execute(
      "INSERT INTO playlists (user_id, name, description) VALUES (?, ?, ?)",
      [userId, name, description || null],
    );
    return result.insertId;
  },

  async delete(id) {
    const [result] = await db.execute("DELETE FROM playlists WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },
};

module.exports = PlaylistModel;
