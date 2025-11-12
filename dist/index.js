import jwt from "jsonwebtoken";
import express from "express";
import { contentModel, userModel } from "./db.js";
import dotenv from "dotenv";
import { authMiddleWare } from "./middleware.js";
dotenv.config();
const app = express();
app.use(express.json());
app.post("/api/v1/signup", async (req, res) => {
    try {
        const username = req.body.username;
        const password = req.body.password;
        await userModel.create({
            username: username,
            password: password,
        });
        return res.json({
            message: "User signup",
        });
    }
    catch (e) {
        console.log(e);
    }
});
app.post("/api/v1/signin", async (req, res) => {
    try {
        const username = req.body.username;
        const password = req.body.password;
        const response = await userModel.findOne({
            username: username,
            password: password,
        });
        if (!response) {
            return res.status(403).json({
                message: "Creditanls not correct",
            });
        }
        if (response) {
            const token = jwt.sign({ username, id: response._id }, process.env.JWT_SECRECT);
            return res.status(200).json({
                token,
                message: "You are signin",
            });
        }
    }
    catch (e) {
        return res.status(403).json({
            message: "Something went wrong",
            e,
        });
    }
});
app.post("/api/v1/content", authMiddleWare, async (req, res) => {
    try {
        const content = req.body.content;
        const link = req.body.link;
        const response = await contentModel.create({
            content: content,
            link: link,
            tag: [],
            //@ts-ignore
            userId: req.userId,
        });
        if (!response) {
            return res.status(403).json({
                message: "Invalid credetials",
            });
        }
        if (response) {
            return res.status(200).json({
                message: "Succesfully inserted",
            });
        }
    }
    catch (error) {
        return res.status(500).json({
            error,
            message: "Something went wrong",
        });
    }
});
app.get("/api/v1/content", authMiddleWare, async (req, res) => {
    try {
        //@ts-ignore
        const userId = req.userId;
        const content = await contentModel.find({
            userId: userId
        }).populate("userId", "username");
        if (!content) {
            return res.status(403).json({
                message: "Not found "
            });
        }
        if (content) {
            return res.status(200).json({
                content
            });
        }
    }
    catch (error) {
        console.log(error);
    }
});
app.delete("/api/v1/content", authMiddleWare, async (req, res) => {
    const contentId = req.body.contentId;
    const response = await contentModel.deleteMany({
        contentId: contentId,
        //@ts-ignore
        userId: req.userId
    });
    if (!response) {
        return res.status(403).json({
            message: "Cant find delete"
        });
    }
    if (response) {
        return res.status(200).json({
            message: "Deleted Succesfully"
        });
    }
});
app.post("/api/v1/brain/share", (req, res) => { });
app.get("/api/v1/brain/:shareLink", (req, res) => { });
app.listen(process.env.PORT || 3000, () => {
    console.log("listening");
});
//# sourceMappingURL=index.js.map