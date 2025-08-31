class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius * this.radius;
  }

  getPerimeter() {
    return 2 * Math.PI * this.radius;
  }
}

// Test
const c1 = new Circle(5);
const c2 = new Circle(10);

console.log("Radius 5 bo'lgan aylana yuzasi:", c1.getArea());
console.log("Radius 5 bo'lgan aylana perimetri:", c1.getPerimeter());

console.log("Radius 10 bo'lgan aylana yuzasi:", c2.getArea());
console.log("Radius 10 bo'lgan aylana perimetri:", c2.getPerimeter());
