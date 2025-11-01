// let buah= ["mannga","apel","jeruk"];
// console.log(buah[0]);
// console.log(buah[1]);
// console.log(buah[2]);

//array//
//  let buah= ["mannga","apel","jeruk"];

//  buah.forEach(function(item){
//     console.log(item);
//     document.getElementById("buahcontainer").innerHTML +=`<li>${item}</li>`;
//  });

//aaryobject//

let buku = [
  {
    judul: "Laskar Pelangi",
    penulis: "Andrea Hirata",
    tahun: 2005,
  },
  {
    judul: "Bumi Manusia",
    penulis: "Pramoedya Ananta Toer",
    tahun: 1980,
  },
  {
    judul: "Negeri 5 Menara",
    penulis: "Ahmad Fuadi",
    tahun: 2009,

  },
  
];
buku.forEach(function(x ,index){
    // console.log(x.judul);
    document.getElementById("bukucontainer").innerHTML +=`<tr>
      <th scope="row">${index +2}</th>
      <td>${x.judul}</td>
      <td>${x.penulis}</td>
      <td>${x.tahun}</td>
    </tr>`;
    // document.getElementById("bukucontainer").innerHTML +=`<li>judule: ${item.judul},  penulise kuh: ${item.penulis},tahunya :${item.tahun}</li>`;
  });

//   document.getElementById("bukucontainer").innerHTML +=