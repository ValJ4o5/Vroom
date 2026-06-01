const pool = require("../config/db");

const getCars = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM cars ORDER BY created_at DESC"
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const getCarById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM cars WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Car not found",
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const createCar = async (req, res) => {
    try {
        const {
            brand,
            model,
            year,
            fuel_type,
            transmission,
            mileage,
        } = req.body;

        const result = await pool.query(
            `
      INSERT INTO cars (
        brand,
        model,
        year,
        fuel_type,
        transmission,
        mileage
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
      `,
            [
                brand,
                model,
                year,
                fuel_type,
                transmission,
                mileage,
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const updateCar = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            brand,
            model,
            year,
            fuel_type,
            transmission,
            mileage,
        } = req.body;

        const result = await pool.query(
            `
      UPDATE cars
      SET
        brand = $1,
        model = $2,
        year = $3,
        fuel_type = $4,
        transmission = $5,
        mileage = $6
      WHERE id = $7
      RETURNING *
      `,
            [
                brand,
                model,
                year,
                fuel_type,
                transmission,
                mileage,
                id,
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Car not found",
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

const deleteCar = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM cars WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Car not found",
            });
        }

        res.json({
            message: "Car deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

module.exports = {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
};