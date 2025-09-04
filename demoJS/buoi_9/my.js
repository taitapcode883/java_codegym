const a = +prompt("Nhập số tiền gửi mỗi tháng");
const b = +prompt("Nhập số tháng gửi");
const r = 0.06;

const goc = a * b;

const lai = goc * r * b/12;

const tong = goc + lai;

console.log("Tiền gốc:", goc);
console.log("Tiền lãi:", lai);
console.log("Tổng nhận:", tong);
