function kvadratson(son) {
  const result = {};

  for (const n of son) {
    result[n] = n * n;
  }

  return result;
}

console.log(kvadratson([2, 3, -4, 5]));
console.log(kvadratson([2, 1, 9,11]));
