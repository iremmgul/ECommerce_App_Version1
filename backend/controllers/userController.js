const { User } = require("../models");

exports.getUserByUsername = async (req, res) => {
  const { username } = req.params;
 
  try {
    const user = await User.findOne({ where: { username } });
    
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      username: user.username,
      email: user.email,
    });
  } catch (err) {
    console.log("🔍 HATA", err);
    res.status(500).json({ message: "Server error" ,error: err});
  }
};
