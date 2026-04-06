const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const products = {
  laptop: { name: "High-End Workstation", price: 2500, region: "Conflict Zone" },
  shirt: { name: "Cotton T-Shirt", price: 30, region: "Stable Zone" }
};

app.get('/api/analyze/:item', (req, res) => {
  const item = req.params.item;
  const product = products[item];

  const isUrgent = item === "laptop";

  res.json({
    ...product,
    newsHeadline: isUrgent
      ? "War affecting semiconductor supply"
      : "Stable market conditions",
    sentimentScore: isUrgent ? -0.8 : 0.5,
    isUrgent,
    recommendation: isUrgent
      ? "BUY NOW: Prices may increase"
      : "PRICE STABLE"
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));