let nameBook = prompt("Nhập tên sách").trim();
let category = prompt("Thể loại").trim();
let Status = prompt("Trạng thái (có sẵn or đã mượn)").trim();

if((category == "Khoa học" || category == "Lịch sử") && Status == "có sẵn"){
    console.log(`Sách này có trong thư viện`);
}else if((category == "Khoa học" || category == "Lịch sử") && Status == "đã mượn") {
    console.log(`Sách này đã được mượn`);
}

if(category == "Văn học" || category == "Truyện"){
    console.log(`Sách này có thể đọc giải trí`);
}