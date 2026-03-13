const myClass = {
    name:" K22"
};
console.log(myClass);
console.log("-----");

myClass["major"]= "Playwright"; // // thêm thuộc tính
console.log(myClass);
console.log("-----");

myClass.language="TypeScript"; // thêm thuộc tính
console.log(myClass);
console.log("-----");

myClass.name= "K23"; // update thuộc tính
console.log(myClass);
console.log("-----");

delete myClass.language; // xóa thuộc tính
console.log(myClass);
console.log("-----");