/*let a = +prompt("nhập số bạn muốn kiểm tra ");
if (a % 2 == 0){
    alert(a + " la so ch");
}else{
    alert(a + " la so le");''
}
/*
bt1 : nhap diem hk1,2 neu diem trung binh lon hon 6 thi dat
nguoc lai k dat
 */
let n = prompt("nhap ten cua ban")
let x = +prompt("nhap diem tong hk1")
let y = +prompt("nhap diem tong hk2")
if (x < 0 || x > 10 || y < 0 || y > 10) {
    alert(" diem hk1 va hk2 phai chay tu 0-10")
}else {
    let z = (x + y) / 2;
    if (z >= 6) {
        alert(n + " da dat voi so diem trung binh la: " + z);
    } else {
        alert(n + " khong dat voi so diem trung binh la: " + z);
    }
}



