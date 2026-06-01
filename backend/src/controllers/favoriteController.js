const pool = require("../config/db");

const getFavorites = async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT
        favorites.id,
        favorites.created_at,
        users.name AS user_name,
        listings.title,
        listings.price
      FROM favorites
      JOIN users ON favorites.user_id = users.id
      JOIN listings ON favorites.listing_id = listings.id
      ORDER BY favorites.created_at DESC
    `);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const createFavorite = async (req, res) => {
    try {
        const {
            user_id,
            listing_id,
        } = req.body;

        const result = await pool.query(
            `
      INSERT INTO favorites (
        user_id,
        listing_id
      )
      VALUES ($1, $2)
      RETURNING *
      `,
            [
                user_id,
                listing_id,
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const deleteFavorite = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM favorites WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Favorite not found",
            });
        }

        res.json({
            message: "Favorite removed successfully",
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

module.exports = {
    getFavorites,
    createFavorite,
    deleteFavorite,
};