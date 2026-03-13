let monHoc = ["Toán", " Lý",'Hóa','sinh',"anh"];

console.log(monHoc[4]);

// lấy độ dài array
// console.log(monHoc.length);

// console.log(monHoc[monHoc.length-1]); // lấy item cuối
// monHoc[3]="Sinh";
// console.log(monHoc);

const danhSach=["Phong", " Uyên","A"];
danhSach.push("Trang"); // thêm phần tử cuối
console.log(danhSach);

//danhSach.pop(); // xóa phần tử cuối
const phanTuBiXoa =danhSach.pop();
console.log(phanTuBiXoa);
console.log(danhSach);

//danhSach.shift(); // xóa phần tử ở đầu
const phanTuBiXoaDau =danhSach.shift();
console.log(phanTuBiXoaDau);
console.log(danhSach);

danhSach.unshift("first"); // thêm ở đầu
console.log(danhSach);

// const danhSach = ["Phong", "Uyên"];

 
// // Thêm vào cuối

// danhSach.push("Phong");

// console.log(danhSach);

 

// // Xoá ở cuối

// const phanTuBiXoa = danhSach.pop();

// console.log(danhSach);

 

// // Thêm ở đầu

// danhSach.unshift("Hương Anh");

// console.log(danhSach);

 

// // Xoá ở đầu

// danhSach.shift();

// console.log(danhSach);