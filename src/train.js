function palindromCheck(str){
    const lowered = str.toLowerCase();
    const reversed = lowered.split("").reverse().join("");

    return lowered === reversed;
}

console.log(palindromCheck("mom"));
console.log(palindromCheck("tabobat"));
console.log(palindromCheck("momomo"));