function hasProperty(obj, key) {
  if (obj === null || typeof obj !== "object") {
    return false;
  }
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW" }, "name")); 
console.log(hasProperty({ name: "BMW" }, "year")); 