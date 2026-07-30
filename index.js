const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const Chat = require("./models/chat.js");

app.set(path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log("errror occurred"));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
} 

app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  res.render("index.ejs", {chats});
});

app.get("/chats/new", (req, res) => {
  res.render("new.ejs")
});

app.post("/chats", (req, res) => {
  let {from, to, msg} = req.body;
  const chat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date()
  });
  chat.save()
    .then((res) => console.log("Chat saved"))
    .catch((err) => console.log(err));
  res.redirect("/chats");
});

app.get("/chats/:id/edit", async (req, res) => {
  let {id} = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", {chat});
});

app.put("/chats/:id", async (req,res) => {
  let {id} = req.params;
  let {msg: newmsg} = req.body;
  let chat = await Chat.findByIdAndUpdate(
    id, 
    {msg: newmsg},
    {runValidators: true}
  );
  res.redirect("/chats");
});

app.delete("/chats/:id", async (req, res) => {
  let {id} = req.params;
  let chat = await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
});

app.listen(8080, () => {
  console.log("App is listening on port 8080");
});