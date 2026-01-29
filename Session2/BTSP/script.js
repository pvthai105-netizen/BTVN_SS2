let userName = prompt("Tên người dùng:");
let role = prompt("Vai trò: admin / student / guest");
let accountBalance = +prompt("Số dư tài khoản -điền giá tiền , -để rỗng hoặc 0 nếu hết tiền");
let Status = prompt("Trạng thái thẻ thư viện true nếu hoạt động nhập khác là không hoạt động");
let deadline = +prompt("Số ngày quá hạn trả sách");
console.log(`---- HỆ THỐNG MƯỢN TRẢ ----`);
if(userName === " " || userName === ""){
    console.log(`Tên người dùng không được bỏ trống`);
}else{
    console.log(`Người dùng: ${userName}`);
}
if (role == "admin"){
    console.log(`Quyền hạn: Chào Admin, bạn có toàn quyền hệ thống.`);
}else if(role == "student"){
    console.log(`Quyền hạn: Chào sinh viên, bạn có thể mượn sách.`);
}else if (role == "guest"){
    console.log(`Quyền hạn: Chào Khách, bạn chỉ có thể đọc tại chỗ.`);
}else{
    console.log(`Lỗi: Vai trò không hợp lệ.`);
}

if((role == "student" || role == "admin") && (accountBalance > 0 && Status == "true")){
    console.log(`Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH`);
}else {
    console.log(`Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI`);
}

if(deadline <= 0){
    console.log(`Tình trạng trả sách: Cảm ơn bạn đã trả đúng hạn
Tiền phạt: 0 VND`);
}else if(1 <= deadline <= 5){
    console.log(`Tiền phạt: ${deadline * 5000} VND`);
}else if(6 <= deadline <=10){
    console.log(`Tiền phạt: ${deadline * 10000} VND`);
}else {
    console.log(`Tiền phạt: 200.000VND
        -TÀI KHOẢN BỊ KHÓA`);
}


