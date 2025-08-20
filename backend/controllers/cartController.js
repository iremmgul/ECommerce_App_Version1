const { Cart } = require("../models");
const { Product } = require("../models");

exports.addToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    
    const [cartItem, created] = await Cart.findOrCreate({
      where: { user_id: userId, product_id: productId },
      defaults: { quantity },
    });

    if (!created) {
      cartItem.quantity += quantity;
      await cartItem.save();
    }

    res.json({ message: "Ürün sepete eklendi" });
  } catch (err) {
    console.error("Sepete eklerken hata:", err);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

exports.removeFromCart = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    await Cart.destroy({
      where: { user_id: userId, product_id: productId },
    });

    res.json({ message: "Ürün sepetten çıkarıldı" });
  } catch (err) {
    console.error("Sepetten çıkarırken hata:", err);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

exports.checkCart = async (req, res) => {
  const { userId, productId } = req.query;

  try {
    const cartItem = await Cart.findOne({
      where: { user_id: userId, product_id: productId },
    });

    res.json({ inCart: !!cartItem });
  } catch (err) {
    console.error("Sepet kontrolü hatası:", err);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

exports.getCartByUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const cartItems = await Cart.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Product,
          as: "product",
        },
      ],
    });

    const formatted = cartItems.map((item) => ({
      id: item.product.id,
      name: item.product.name,
      price: item.product.price,
      rate: item.product.rate,
      stock: item.product.stock,
      image: item.product.image,
      quantity: item.quantity,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Sepet ürünleri çekilirken hata:", err);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};
