class Magic {
  replace(str, a, b) {
    let res = "";
    for (let i = 0; i < str.length; i++) {
      res += str[i] === a ? b : str[i];
    }
    return res;
  }

  length(data) {
    if (typeof data === "string" || Array.isArray(data)) {
      return data.length;
    } else if (typeof data === "object") {
      return Object.keys(data).length;
    }
    return String(data).length;
  }

  toUpperCase(str) {
    const obj = {
      a: "A", b: "B", c: "C", d: "D", e: "E",
      f: "F", g: "G", h: "H", i: "I", j: "J",
      k: "K", l: "L", m: "M", n: "N", o: "O",
      p: "P", q: "Q", r: "R", s: "S", t: "T",
      u: "U", v: "V", w: "W", x: "X", y: "Y", z: "Z"
    };
    let res = "";
    for (let i = 0; i < str.length; i++) {
      let ch = str[i];
      res += obj[ch] ? obj[ch] : ch;
    }
    return res;
  }

  repeat(data, n) {
    let res = "";
    for (let i = 0; i < n; i++) {
      res += data + " ";
    }
    return res.trim();
  }

  count(str) {
    let obj = {};
    for (let i = 0; i < str.length; i++) {
      let ch = str[i];
      if (ch !== " ") {
        obj[ch] = (obj[ch] || 0) + 1;
      }
    }
    return obj;
  }
}

const magic = new Magic();

console.log(magic.replace("salom", "a", "o")); 
console.log(magic.length([1,2,3,4])); 
console.log(magic.toUpperCase("hello world")); 
console.log(magic.repeat("salom", 3)); 
console.log(magic.count("hello world"));
