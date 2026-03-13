const lop1 = {
    name: "A1",
    diem: [10, 8, 5.6]
}
const lop2 = {
    name: "A2",
    diem: [10, 8, 7]
}   

//TB = tổng/ số phần tử
let tongDiemLop1 = 0
for( let i = 0; i<lop1.diem.length;i++){
tongDiemLop1+=lop1.diem[i]; // a += 1 <=> a = a+1 => tongDiemLop1 = tongDiemLop1+ lop1.diem[i]
}

const TB1 = tongDiemLop1/lop1.diem.length;
console.log(`Điểm trung bình của lớp ${lop1.name} là ${TB1}`);

function ketQua(lop){
let tongDiemLop = 0
for( let i = 0; i<lop.diem.length;i++){
tongDiemLop+=lop.diem[i]; // a += 1 <=> a = a+1 => tongDiemLop1 = tongDiemLop1+ lop1.diem[i]
}
const TB1 = tongDiemLop/lop.diem.length;
console.log(`Điểm trung bình của lớp ${lop.name} là ${TB1}`);
console.log("===");
}

ketQua(lop1);
ketQua(lop2);

function tinhTrungBinh(diem){
    let tong = 0;
    for( let i = 0; i<diem.length; i++){
        tong+=diem[i];
    }
    return tong/diem.length;
}
function inTrungBinh(diem, tenLop){
console.log(`Điểm trung bình của lớp ${tenLop} là ${diem}`);
}
const TB3 = tinhTrungBinh(lop1.diem);
inTrungBinh(TB3,lop1.name);
const TB2= tinhTrungBinh(lop2.diem);
inTrungBinh(TB2,lop2.name);
//MỖI 1 HÀM SẼ CHỈ LÀM 1 TÍNH NĂNG DUY NHẤT

function tinhVaInTrungBinh(lop){
    const TB = tinhTrungBinh(lop.diem);
    inTrungBinh(TB,lop.name);
    console.log("gom hàm");
}

tinhVaInTrungBinh(lop1);
tinhVaInTrungBinh(lop2);