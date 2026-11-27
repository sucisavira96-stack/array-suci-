// 1. Membuat array berisi angka acak
let angka = [12, 5, 8, 20, 3, 15, 7, 10];

// Menampilkan array
console.log("Array awal:", angka);

// 2. Mengurutkan angka dari terbesar ke terkecil
let terbesar = [...angka].sort((a, b) => b - a);

console.log("Urutan terbesar ke terkecil:", terbesar);

// 3. Mengurutkan angka dari terkecil ke terbesar
let terkecil = [...angka].sort((a, b) => a - b);

console.log("Urutan terkecil ke terbesar:", terkecil);

// 4. Menjumlahkan semua nilai dalam array
let jumlah = angka.reduce((total, nilai) => total + nilai, 0);

console.log("Jumlah semua angka:", jumlah);

// 5. Menampilkan angka genap saja
let genap = angka.filter((nilai) => nilai % 2 === 0);

console.log("Angka genap saja:", genap);