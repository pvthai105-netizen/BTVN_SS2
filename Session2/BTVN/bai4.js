let nameBook = prompt("Tên sách:");
let userName = prompt("Tên người mượn:");
let favorite = +prompt("Mức độ yêu thích (1-5)");

if(favorite == 5 || favorite == 4){
    console.log(`Đây là cuốn sách yêu thích của bạn`);
}else if(favorite == 3){
    console.log(`Sách này khá ổn có thể mượn`);
}else if(favorite == 1 || favorite == 2){
    console.log(`Sách này bạn có thể cân nhắc mượn lại sau`);
}else {
    console.log(`Vui lòng nhập độ yêu thích từ 1 - 5`);
}