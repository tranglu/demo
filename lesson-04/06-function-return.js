function tinhTong (a,b){
    return a+b; // trả về giá trị, không in ra
}

const tongThuNhat = tinhTong(20,3);
const tongThuHai = tinhTong(1,5);

console.log(tongThuHai);
console.log(tongThuNhat);

if ( tongThuNhat>tongThuHai){
    console.log(`Tong thu nhất lớn hơn:`+ tongThuNhat);
}
else{
    console.log(`Tong thu hai lớn hơn:`, tongThuHai);
}
