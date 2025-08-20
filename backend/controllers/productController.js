const { Op, fn, col, where, literal } = require("sequelize");
const { Product } = require("../models");

exports.getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByPk(id); 
    console.log(id);
    if (!product) {
      return res.status(404).json({ message: "Ürün bulunamadı" });
    }
    res.json(product); 
  } catch (error) {
    console.error("Ürün getirme hatası:", error);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const search = req.query.search || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    const whereClause = search
      ? {
          [Op.or]: [
            { name: { [Op.iLike]: `${search}%` } },
            { description: { [Op.iLike]: `${search}%` } },
          ],
        }
      : {};

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      offset,
      limit,
    });

    res.json({
      products: rows,
      totalCount: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error("❌ Ürünler alınırken hata:", error);
    res.status(500).json({ message: "Sunucu hatası" });
  }
};

