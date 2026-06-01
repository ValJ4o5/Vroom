const pool = require("../config/db");

const getListings = async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT
        listings.*,
        users.name AS seller_name,
        cars.brand,
        cars.model,
        cars.year,
        cars.fuel_type,
        cars.transmission,
        cars.mileage
      FROM listings
      JOIN users ON listings.user_id = users.id
      JOIN cars ON listings.car_id = cars.id
      ORDER BY listings.created_at DESC
    `);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const getListingById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `
      SELECT
        listings.*,
        users.name AS seller_name,
        cars.brand,
        cars.model,
        cars.year,
        cars.fuel_type,
        cars.transmission,
        cars.mileage
      FROM listings
      JOIN users ON listings.user_id = users.id
      JOIN cars ON listings.car_id = cars.id
      WHERE listings.id = $1
      `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Listing not found",
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const createListing = async (req, res) => {
    try {
        const {
            user_id,
            car_id,
            title,
            description,
            price,
        } = req.body;

        const result = await pool.query(
            `
      INSERT INTO listings (
        user_id,
        car_id,
        title,
        description,
        price
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
            [
                user_id,
                car_id,
                title,
                description,
                price,
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const updateListing = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            price,
        } = req.body;

        const result = await pool.query(
            `
      UPDATE listings
      SET
        title = $1,
        description = $2,
        price = $3
      WHERE id = $4
      RETURNING *
      `,
            [
                title,
                description,
                price,
                id,
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Listing not found",
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const deleteListing = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM listings WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Listing not found",
            });
        }

        res.json({
            message: "Listing deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

module.exports = {
    getListings,
    getListingById,
    createListing,
    updateListing,
    deleteListing,
};