let library = prompt("Nhập số lượng sách");
if (library === null || library.trim() === "" || isNaN(+library)) {
    console.log("Lỗi nhập liệu");
}else if(library < 10){
    console.log(`Thư viện có ít sách`);
}else if(library <= 20){
    console.log(`Thư viện có số lượng sách vừa đủ`);
}else {
    console.log(`Thư viện có nhiều sách`);
}