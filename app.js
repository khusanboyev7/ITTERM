require("dotenv").config({ path: `.env.${process.env.NODE_ENV}` });

const express = require("express");
const config = require("config");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const exHbs = require("express-handlebars");


const indexRouter = require("./routes/index.routes");
const viewRouter = require("./routes/view.routes");

const errorHandingMiddleware = require("./middlewares/errors/error-handing.middleware");

const PORT = config.get("PORT") || 3000;

require("dotenv").config({ path: `.env.${process.env.NODE_ENV}` });



const app = express();
app.use(cookieParser());

app.use(express.json());

const hbs = exHbs.create({
  defaultLayout: "main",
  extname: "hbs"
})

app.engine("hbs", hbs.engine);
app.set("view engine", "handlebars");
app.set("views", "./views");
app.use(express.static("views"));

app.use("/", viewRouter); // fronted
app.use("/api", indexRouter); // backend





app.use(errorHandingMiddleware); // eng oxirida

async function start() {
  try {
    const uri = config.get("dbUri");
    await mongoose.connect(uri);

    app.listen(PORT, () => {
      console.log(` Server started at: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(" Serverda xatolik:", error.message);
  }
}

start();
