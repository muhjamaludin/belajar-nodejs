class Aritmatika {
  // Konstruktor
  function() {
    console.log("Konstruktor");
  }
}
// Method
Aritmatika.prototype.bagi = function (x, y) {
  console.log("Bagi");
};
// Method
Aritmatika.prototype.kurang = function (x, y) {
  console.log("Kurang");
};

export default Aritmatika;
