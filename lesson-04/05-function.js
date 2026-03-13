function chao(){
    console.log("===");
    console.log ("Xin chào");
    console.log("===");
}
// gọi hàm
chao();

// truyền biến vào function
function tinhDienTich(a,b){
    const dienTich = a*b;
    console.log(`Square root of ${a}, ${b} là ${dienTich}`)
}

// ứng dụng
tinhDienTich(10,2);
tinhDienTich(2,0);

function kiemTraDiem(ten, diem){
    if(diem>=5){
        console.log(`${ten} - đỗ - ${diem} diem`);

    }
    else{
        console.log(`${ten} - trượt - ${diem} diem`);
    }
}

function kiemTraDiem2 (ten, diem){
    let trangThai="đỗ";
    if(diem<5){
        trangThai="trượt";
    }
    console.log(`${ten} - ${trangThai} - ${diem} điểm`);
}
kiemTraDiem("trang",5);
kiemTraDiem("a",1);

kiemTraDiem2("b", -1);