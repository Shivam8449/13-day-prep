const products = [
  ['Electronics', 'Laptop', 999],
  ['Clothing', 'Shirt', 29],
  ['Electronics', 'Mouse', 25],
  ['Clothing', 'Pants', 49],
  ['Electronics', 'Keyboard', 75],
  ['Clothing', 'Jacket', 89]
];

const categorizedProducts = products.reduce((acc, [category, name, price]) => {
  // Initialize category if it doesn't exist
  if (!acc[category]) {
    acc[category] = [];
  }

  // Push product object
  acc[category].push({ name, price });

  return acc;
}, {});

// Sort each category by price
Object.keys(categorizedProducts).forEach(category => {
  categorizedProducts[category].sort((a, b) => a.price - b.price);
});

console.log(categorizedProducts);
