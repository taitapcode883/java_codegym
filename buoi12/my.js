/*
for: dành cho trường hợp biết số lần lặp
vong lap for thuc hien it nhat 0 lan
cú pháp:
for(1,2,3){
    4
}
1: khối ệnh thực hiện trước khi lặp -> khai báo biến lăp
2: điều kiện lặp - đánh giá xem vong lặp có thuc hiẹn tiếp không
    + dúng chay tiếp
    + sai dừng lại
4: khối lệnh lặp nêu 2 đúng
3: khối lệnh chạy sau mỗi lần lặp - sau 4
 */
// for(let i = 0; i < 10; i++) {
//     document.write("Xin chào")
//     document.write("<br>")
// }
// for(let i = 1; i < 101; i++) {
//     if(i % 2 == 0) {
//         document.write(i + "<br>")
//     }
// }

/*
bài tập 2

 */
// for(let i = 1; i < 101; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         document.write(i + ": fizzBuzz" + "<br>")
//     } else if( i % 3 == 0 ){
//         document.write(i + ": fizz" + "<br>")
//     } else{
//         document.write(i + ": Buzz" + "<br>")
//     }
// }

/*
while-> dung khi khong biet so lan lap
vong lap while thuc hien it nhat 0 lan

cu phap:
while(1){
    2
}
1: dieu kien - dung thi chay 2
             - sai thi thoat

vd: nhap vao n, in ra so < n
 */
// let i = 1;
// let n = +prompt("nhap n: ")
// while (i < n) {
//     document.write(i + ",")
// }

/*
do-while dung khi vong lap dam bao thuc hien it nhat 1 lan
so lan thuc hien it nhat 1 lan

cu phap:
do{
    1
while(2)

1: khoi lenh lap lai
2: dieu kien lap - dung chay 1
                 - sai thoat luon
thu tu chay : 1 -> 2 -> dung quay lai 1
                        sai thoat
 */
// let i = 10;
// do{
//     document.write(i + ",")
//     i--;
// }while(i >= 0);

// phan biet break va continue trong vong lap

/*
break: thoat vong lap
continue: bo qua 1 vong lap hien tai
 */
for(let i = 1; i < 10; i++){
    if(i === 5 ){
        break;
    }
    document.write(i + " ");
}

for(let i = 1; i < 10; i++){
    if(i === 5 ){
        continue;
    }
    document.write(i + " ");
}