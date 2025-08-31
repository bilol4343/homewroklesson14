class Box {
  constructor(length, width, height) {
    this.length = length;
    this.width = width;
    this.height = height;
  }

  getVolume() {
    return this.length * this.width * this.height;
  }
}

function totalVolume(...boxes) {
  let sum = 0;
  for (let box of boxes) {
    sum += box.getVolume();
  }
  return sum;
}

const b1 = new Box(2, 3, 4);
const b2 = new Box(5, 5, 2);
const b3 = new Box(1, 2, 10);

console.log("b1 hajmi:", b1.getVolume());
console.log("b2 hajmi:", b2.getVolume());
console.log("b3 hajmi:", b3.getVolume());
console.log("Umumiy hajm:", totalVolume(b1, b2, b3));
