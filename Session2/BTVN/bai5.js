let nameBook = prompt("Tên sách");
let statusBook = prompt("Trạng thái sách (có sẵn - đã mượn)").trim();
let yearPublication = +prompt(`Năm xuất bản`);
let currenYear = new Date().getFullYear();

if((statusBook == "có sẵn") && (yearPublication >= currenYear - 5 && yearPublication <= currenYear)){
    console.log(`Sách này mới và có sẵn để mượn`);
}else if((statusBook == "đã mượn") && (yearPublication >= currenYear - 10 && yeaPublication <= currenYear)){
    console.log(`Sách này đã mượn nhưng khá mới, có thể mượn lại sau`);
}else if ((statusBook == "đã mượn") && (yearPublication < currenYear - 10 )){
    console.log(`Sách này đã mượn và khá cũ`);
}else if ((statusBook == "có sẵn") && (yearPublication < currenYear - 5 )){
    console.log(`Sách này có sẵn nhưng đã lâu năm`);
}else{
    console.log(`Vui lòng nhập đúng yêu cầu`);
}