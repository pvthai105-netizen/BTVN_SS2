// string
let isActive = "true";

// boolean
let isActive_v2 = true;   

console.log(typeof isActive);
console.log(typeof isActive_v2);

let check = 5 == "5";
let check_v2 = 5 === "5";
let check_v3 = 5 != 5 ;

console.log(check);
console.log(check_v2);
console.log(check_v3);

// Câu điều kiện if else
let age = 20;
if(age < 25){
    console.log(`Toi du tuoi di tu`);
}else if(age < 45){
    console.log(`Toi du tuoi lay vo`);
}else{
    console.log(`Toi thich`);
}

// Toan tu 3 ngoi 

let city = age > 25 ? "Ha noi" : "Ha nam";

// let city_v2 = age > 25 ? console.log("du tuoi lay vo");

// toan tu logic 
let diem = 9;
let tuoi = 20;

if(diem > 9 && tuoi > 18){
    console.log("Do dai hoc");
}else{
    console.log("Truot dai hoc");
}

if (diem > 9 || tuoi >18){
    console.log("Do dai hoc");
}else{
    console.log("Truot dai hoc");
}
// switch case so sanh tuyet doi phai = 10 o case moi chay khong thi vao default
let day = 10;
switch (day) {
    case 10:
        console.log("Hom nay la ngay 1");
        break;
    case 2:
        console.log("Hom nay la ngay thu 2");
        break;
    default:
        console.log("Hom nay la thu 7");     
        break;
}

// falsy 
// null , 0 ,"", unde, false, NaN
// ngoai ca gia tri tren con lai la truthy

let checked;
if(checked) {
    console.log("Tra ve true");
}else{
    console.log("Tra ve false");
}