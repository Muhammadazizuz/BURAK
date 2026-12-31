function objectToArray(obj) {
  return Object.entries(obj);
}

res1 = objectToArray({ a: 10, b: 20 }); 
res2 = objectToArray({ ab: 10, baaa: 20, cee: 12 }); 


console.log(res1);
console.log(res2);
console.log(objectToArray({ abc: 10, b: 20, kk: 90, trtr:900000 }) )