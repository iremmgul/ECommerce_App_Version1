const { Favorite } = require("../models");
const {Product} = require("../models");

exports.addFavorite = async (req, res) => {
  
  const { userId, productId } = req.body;
  try {
    await Favorite.create({ user_id: userId, product_id: productId });
    res.json({ message: "Favorilere eklendi" });
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      res.status(400).json({ message: "Zaten favorilerde" });
    } else {
      res.status(500).json({ message: "Sunucu hatası" });
    }
  }
};

exports.removeFavorite = async (req, res) => {
  const { userId, productId } = req.body;
  try {
    await Favorite.destroy({ where: { user_id: userId, product_id: productId } });
    res.json({ message: "Favoriden çıkarıldı" });
  } catch (err) {
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

exports.checkFavorite = async (req, res) => {
  const { userId, productId } = req.query;
  try {
    const favorite = await Favorite.findOne({ where: { user_id: userId, product_id: productId } });
    res.json({ isFavorite: !!favorite });
  } catch (err) {
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

exports.getFavoritesByUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const favorites = await Favorite.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Product,
          as: "product", 
        },
      ],
    });

    const formatted = favorites.map((fav) => ({
      id: fav.product.id,
      name: fav.product.name,
      price: fav.product.price,
      rate: fav.product.rate,
      stock: fav.product.stock,
      image: fav.product.image,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Favori ürünleri çekerken hata:", err);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};
