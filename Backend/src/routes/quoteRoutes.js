const express = require("express");
const router = express.Router();
const {getQuotes,getQuoteByID,deleteQuote,patchQuote,updateQuote,createQuote} = require("../controllers/quoteController");

router.get("/quotes", getQuotes);
router.get("/quotes/:id", getQuoteByID);
router.post("/quotes", createQuote);
router.put("/quotes/:id", updateQuote);
router.patch("/quotes/:id", patchQuote);
router.delete("/quotes/:id", deleteQuote);


module.exports = router;