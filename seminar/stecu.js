    // 1. PROGRAM PREDIKAT NILAI
    let nilai = 85;

let hasil = nilai >= 90 ? 'A' : 
            nilai >= 80 ? 'B' : 
            nilai >= 70 ? 'C' : 
            nilai >= 60 ? 'D' : 'E' ;

console.log(hasil);

    // 2. BUAT LOOP DAFTAR SISWA
    let siswa = [
    { nama: "Budi", nilai: 85 },
    { nama: "Siti", nilai: 92 },
    { nama: "Andi", nilai: 40 }
];

for (let i = 0; i < siswa.length; i++) {
    let nilai = siswa[i].nilai;
    let p = nilai >= 90 ? "A" : nilai >= 80 ? "B" : nilai >= 70 ? "C" : nilai >= 60 ? "D" : "E";
    
    console.log(siswa[i].nama + " " + nilai + " " + "Predikatnya:" + p);
}

    // 3. BUAT KONDISI KELULUSAN MENGGUNAKAN TERNARY
    let pilihan = 4;
switch (pilihan) {
    case 1:
        console.log("Menu: Lihat Data Siswa");
        break;
    case 2:
        console.log("Menu: Tambah Data Siswa");
        break;
    case 3:
        console.log("Menu: Keluar Aplikasi");
        break;
    default:
        console.log("Pilihan tidak tersedia!");
}