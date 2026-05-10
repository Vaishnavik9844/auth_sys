const express = require("express");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// ADMIN - VIEW ALL USERS
router.get(
    "/all-users",
    authMiddleware,
    roleMiddleware("admin"),

    async (req, res) => {

        const users = await User.find();

        res.json(users);
    }
);


// ADMIN - DELETE USER
router.delete(
    "/delete/:id",
    authMiddleware,
    roleMiddleware("admin"),

    async (req, res) => {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted"
        });
    }
);


// USER - VIEW OWN PROFILE
router.get(
    "/profile",
    authMiddleware,

    async (req, res) => {

        const user = await User.findById(req.user.id);

        res.json(user);
    }
);


// USER - UPDATE OWN PROFILE
router.put(
    "/profile",
    authMiddleware,

    async (req, res) => {

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            req.body,
            { new: true }
        );

        res.json(updatedUser);
    }
);

module.exports = router;