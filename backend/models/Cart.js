module.exports = (sequelize, DataTypes) => {
    const Cart = sequelize.define(
      "Cart",
      {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        user_id: { type: DataTypes.INTEGER, allowNull: false },
        product_id: { type: DataTypes.INTEGER, allowNull: false },
        quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
      },
      {
        tableName: "carts",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: false,
        indexes: [{ unique: true, fields: ["user_id", "product_id"] }],
      }
    );
  
    Cart.associate = (models) => {
      Cart.belongsTo(models.Product, { foreignKey: "product_id", as: "product" });
      Cart.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
    };
  
    return Cart;
  };
  