const db = require("../config/db");

const SongModel = {
  async findByPlaylistId(playlistId) {
    const [rows] = await db.execute(
      `SELECT * FROM playlist_songs
       WHERE playlist_id = ?
       ORDER BY added_at ASC`,
      [playlistId],
    );
    return rows;
  },

  async add(playlistId, song) {
    const {
      deezer_id,
      title,
      artist_name,
      album_title,
      preview_url,
      cover_url,
      duration,
    } = song;
    const [result] = await db.execute(
      `INSERT INTO playlist_songs
         (playlist_id, deezer_id, title, artist_name, album_title, preview_url, cover_url, duration)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        playlistId,
        deezer_id,
        title,
        artist_name,
        album_title || null,
        preview_url,
        cover_url || null,
        duration || 0,
      ],
    );
    return result.insertId;
  },

  async delete(songId, playlistId) {
    const [result] = await db.execute(
      "DELETE FROM playlist_songs WHERE id = ? AND playlist_id = ?",
      [songId, playlistId],
    );
    return result.affectedRows;
  },
};

module.exports = SongModel;
