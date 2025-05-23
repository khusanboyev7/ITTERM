const { createViewPage } = require("../helpers/create_view_page");
const topicsModel = require("../schemas/Topic");

const router = require("express").Router();

router.get("/", (req, res) => {
  res.render(createViewPage("index"), { 
    title: "Asosiy sahifa", 
    isHome: true ,
});
});
router.get("/dictionary", async(req, res) => {
  let dictionary = await topicsModel.find().lean();
  console.log(dictionary);
  res.render(createViewPage("dictionary"), {
    title: "Lug'atlar",
    isDict: true,
    dictionary,
  });
});
router.get("/authors", async(req, res) => {
  let authors = await topicsModel.find().lean();
  console.log(authors);
  res.render(createViewPage("authors"), {
    title: "Asosiy sahifa",
    isAuthor: true,
    authors,
  });
});
router.get("/topics", async (req, res) => {
  let topics = await topicsModel.find().lean();
  console.log(topics);
  
  res.render(createViewPage("topics"), {
    title: "Maqolalar",
    isTopic: true,
    topics,
  });
});
router.get("/login", async(req, res) => {
  let login = await topicsModel.find().lean();
  console.log(login);
  res.render(createViewPage("login"), {
    title: "Tizimga kirish",
    isLogin: true,
    login,
  });
});
  
module.exports = router;