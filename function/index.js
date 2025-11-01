//function

// function sapa(params) {
//     console.log("hello");
    
// }
// sapa();

// a= 10;
// b =5;
// hasil = a+ b;
// console.log(hasil);
//dengan parameter
// function penjumlahan(a,b) {
//     hasil = a+b;
//     console.log(hasil);
    
// }
// penjumlahan(20,5);
// penjumlahan(13,5);
// penjumlahan(10,5);

// function penjumlahan(a=0,b=0) {
//     return a + b;
    
// }
// let x =penjumlahan(3,7);
// console.log(x);

// function penjumlahan(a=0,b=0) {
//    let hasil = a +b
//     return hasil
    
// }
// let x =penjumlahan(3,7);
// console.log(x);

// let umur = 18
// if (umur >=18){
//     console.log("dewasa");
    
// }else{
//     console.log("anak anak");
    
// }

//fungsi cek umur

// function cekumur(umur) {
//    if (umur >=18){
//     console.log("dewasa");
    
// }else{
//     console.log("anak anak");
    
// }
    
    
// }


// cekumur(10);

// function cekumur(umur) {
//    if (umur >=18){
//    return "dewasa";
    
// }else{
// return"anak anak";
    
// }
    
    
// }


// console.log(cekumur(20));

// luas persegi panjang (panjang * lwbar)

// function hitungluaspersegipanjang (panjang,lebar) {
// let hasil = panjang * lebar;
// return hasil;
// }
// console.log(hitungluaspersegipanjang(5,10));

//fungsi expresion

// let cekumur = function (umur) {
//     if (umur >=18) {
//         return "dewasa";
//     }else{
//         return "anak anka";
//     }
// }
// console.log(cekumur(20));

//arrow function

function hargadiskon(harga,persen)
{
    let potongan =harga* (persen/100);
    let totalbayar=harga - potongan ;
    return totalbayar
}
let hargabarang=80000 ;
let persendiskon= 20 ;

let hasil=hargadiskon(hargabarang,persendiskon)
;
console.log("TOTAL YANG HARUS DI BAYAR"+hasil);


