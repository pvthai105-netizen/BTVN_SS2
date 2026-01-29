let nameBook = prompt("Nhập tên sách:");
let authorName = prompt ("Nhập tên tác giả:");
let yearPublication = +prompt("Nhập năm xuất bản:");
const currentYear = new Date().getFullYear();

if(yearPublication === currentYear ){
    console.log(`Đây là sách mới`);
}else if(yearPublication >=currentYear -5 && yearPublication < currentYear){
    console.log(`Đây là sách khá mới`);
}else {
    console.log(`Sách đã cũ`);
}