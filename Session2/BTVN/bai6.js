let nameBook = prompt(`Tên sách`);
let userName = prompt(`Tên người mượn`);
let statusBook = prompt(`Tình trạng sách (có sẵn - đã mượn - không có sẵn)`).trim();
let numberdatemuon = +prompt(`Số ngày mượn`);
let cardLibra = prompt(`Có thẻ thư viện hay không (có - không)`).trim();

if(statusBook === "có sẵn" && cardLibra === "có"){
    console.log(`Chúc mừng, bạn có thể mượn sách này`);
}
if(statusBook === "đã mượn" && numberdatemuon < 30 && cardLibra ==="có"){
    console.log(`Sách đang được mượn, vui lòng đợi đến khi trả lại`);
}else if(statusBook === "đã mượn" && numberdatemuon < 30 && cardLibra ==="không"){
    console.log(`Bạn không thể mượn sách nếu không có thẻ thư viện`);
}else if(statusBook === "không có sẵn"){
    console.log(`Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau`);
}else{
    console.log(`Thông tin không hợp lệ, vui lòng nhập lại`)
}

