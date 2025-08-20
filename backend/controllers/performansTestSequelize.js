const { performance } = require('perf_hooks');
const { Product } = require('../models'); // Sequelize models
const { Op } = require('sequelize');

const performanceTestController = {
  async queryPerformanceTest(req, res) {
    try {
      const results = [];
      
      // Test 1: Total Count
      const start1 = performance.now();
      const totalProducts = await Product.count();
      const duration1 = Math.round(performance.now() - start1);
      results.push({
        test: "Total Count",
        duration: duration1,
        result: totalProducts,
        type: "Simple Query"
      });

      // Test 2: Price > 500 Count  
      const start2 = performance.now();
      const expensiveProducts = await Product.count({
        where: { price: { [Op.gt]: 500 } }
      });
      const duration2 = Math.round(performance.now() - start2);
      results.push({
        test: "Price > 500 Count",
        duration: duration2,
        result: expensiveProducts,
        type: "Filtered Count"
      });

      // Test 3: Top 100 Expensive In-Stock
     // Test 3: Top 100 Expensive In-Stock
const start3 = performance.now();
const topProducts = await Product.findAll({
  where: { 
    stock: { [Op.gt]: 0 } // ← 0'dan büyük (sıfırdan farklı)
  },
  order: [['price', 'DESC']],
  limit: 100,
  attributes: ['id', 'name', 'price']
});
const duration3 = Math.round(performance.now() - start3);
results.push({
  test: "Top 100 Expensive In-Stock",
  duration: duration3,
  result: topProducts.length,
  type: "Complex Query"
});

      // Test 4: Text Search (LIKE)
      const start4 = performance.now();
      const searchResults = await Product.count({
        where: {
          name: { [Op.like]: '%Product%' }
        },
        limit: 1000
      });
      const duration4 = Math.round(performance.now() - start4);
      results.push({
        test: "Text Search (LIKE)",
        duration: duration4,
        result: searchResults,
        type: "Text Search"
      });

      // Test 5: Price Range
      const start5 = performance.now();
      const midPriceProducts = await Product.count({
        where: {
          price: { [Op.between]: [100, 500] }
        }
      });
      const duration5 = Math.round(performance.now() - start5);
      results.push({
        test: "Price Range (100-500)",
        duration: duration5,
        result: midPriceProducts,
        type: "Range Query"
      });

      res.json({
        testDate: new Date().toISOString(),
        totalRecordsInDB: totalProducts,
        testResults: results
      });

    } catch (error) {
      console.error('Performance test error:', error);
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = performanceTestController;