const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/posts.js");
const cookieparser = require("cookie-parser");
const session = require("express-session");

app.use(session({secret: "mySuperSecretString", resave: false, saveUninitialized: true}));



// app.get("/", (req ,res) => {
//     res.send("test successful");
// });


app.listen(3000, () => {
    console.log("app is listning to 3000 port");
});