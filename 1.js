class WordFinder {
  constructor(words, x) {
    this.words = words;
    this.x = x;
  }
  findIndices() {
    return this.words
      .map((w, i) => w.includes(this.x) ? i : -1) 
      .filter(i => i !== -1); 
  }
}

const wf = new WordFinder(["apple","banana","cherry","date"], "a");
console.log(wf.findIndices()); 