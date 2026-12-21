//MITASK L

function ters(sentence) {
  const reversed = sentence
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");

  console.log(reversed);
}

ters("we like we like");
ters("lorem ipsum dolor sit amet");
ters("hello hello do you like it?");
