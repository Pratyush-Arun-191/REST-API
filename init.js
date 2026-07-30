const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log("errror occurred"));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chats = [
    {from: "Tommy", to: "Sonny", msg: "I don't have the money Sonny", created_at: new Date()},
    {from: "Sonny", to: "Tommy", msg: "That was my money tommy my moneyyy", created_at: new Date()},
    {from: "Alex", to: "Jordan", msg: "Hey, did you finish the assignment yet?", created_at: new Date()},
    {from: "Sarah", to: "Michael", msg: "I'm really struggling with the fourth question.", created_at: new Date()},
    {from: "Elena", to: "David", msg: "Wait, nevermind, I think I just figured it out!", created_at: new Date()},
    {from: "Marcus", to: "Chloe", msg: "Are we still meeting up at the library later?", created_at: new Date()},
    {from: "Rohan", to: "Aisha", msg: "Let me know when you're leaving your place.", created_at: new Date()},
    {from: "Lucas", to: "Emma", msg: "Also, please don't kill me", created_at: new Date()},
    {from: "Daniel", to: "Sophia", msg: "I might be running 5 minutes late to kill you", created_at: new Date()},
    {from: "Ryan", to: "Olivia", msg: "See you soon!", created_at: new Date()}
]

Chat.insertMany(chats)
    .then((res) => console.log(res));