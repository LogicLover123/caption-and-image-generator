const express = require("express");
const multer = requrie("multer");
const uploadFile = require("./services/storage.service");
const postModule = require("./models/post.model");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const uplaod = multer({ stroage: multer.memoryStorage() });

app.post("./create-post", uplaod.single("image"), async (req, res) => {
  const result = await uplaodFile(req.file.buffer);

  const post = await postModel.create({
    image: result.uri,
    caption: req.body.caption,
  });

  return res.status(201).json({
    message: "post crated successfully",
    post,
  });
});

app.get("/posts", async (req, res) => {
  const posts = await postModel.find();

  return res.status(200).json({
    message: "Posts fetched  successfully",
    posts,
  });
});

module.exports = app;
