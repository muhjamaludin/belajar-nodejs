import { perkalian } from "./Modulesederhana.js";
import Aritmatika from "./Aritmatika.js";

var hasil = perkalian(5, 5);
console.log(hasil);
console.log("--".repeat(20));

console.log("Class Module");
var aritmatika = new Aritmatika();
aritmatika.kurang();
