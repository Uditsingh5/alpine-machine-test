import mongoose from "mongoose";
import Product from "../schemas/product.schema.js";

// getALL
export const getAll = async (req, res) => {
    try {
        const data = await Product.find();
        console.log("data", data);
        res.status(200).json({
            message: "getting all Products",
            data: data,
        });
    } catch (e) {
        console.error("Getting All Products Failed!");
    }
};

// get by Id
export const getById = async (req, res) => {
    const id = req.id;
    try {
        const data = await Product.findById(id);
        res.json({
            message: "getting Product by ID",
            data: data,
        });
    } catch (e) {
        console.error("Getting Product Failed!");
    }
};

export const addProduct = async (req, res) => {
    try {
        if (!req.body.name || !req.body.price) {
            res.status(400).json({
                message: "Name or Price is missing",
            });
        }
        const data = await Product.create(req.body);
        res.json({
            message: "Adding Product",
            data: data,
        });
    } catch (e) {
        console.error("Adding Product Failed!");
    }
};
export const update = async (req, res) => {
    try {
        const id = req.id;
        const data = await Product.findByIdAndUpdate(id, req.body);

        res.json({
            message: "updating Product",
            data: data,
        });
    } catch (e) {
        console.error("Updating Product Failed!");
    }
};
export const remove = async (req, res) => {
    try {
        if (!req.id) {
            res.status(400).json({
                message: "Id is missing",
            });
        }
        const data = await Product.findByIdAndDelete(req.id);
        res.json({
            message: "Removing Product",
            data: data,
        });
    } catch (e) {
        console.error("Removing Product Failed!");
    }
};

// ADD
// update
// delete
