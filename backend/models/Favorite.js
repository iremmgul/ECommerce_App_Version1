module.exports = (sequelize, DataTypes) => {
  const Favorite = sequelize.define("Favorite", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    product_id: { type: DataTypes.INTEGER, allowNull: false },
  }, {
    tableName: "favorites",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
    indexes: [{ unique: true, fields: ['user_id', 'product_id'] }]
  });

  Favorite.associate = (models) => {
    Favorite.belongsTo(models.Product, { foreignKey: "product_id", as: "product" });
    Favorite.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
  };

  return Favorite;
};