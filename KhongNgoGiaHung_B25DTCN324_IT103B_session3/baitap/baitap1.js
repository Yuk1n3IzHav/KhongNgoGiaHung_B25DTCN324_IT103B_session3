let borrowNumber = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

let total = 0;

for (let i = 1; i <= borrowNumber; i++) {
    alert("Nhập thông tin lượt mượn thứ " + i);

    let borrowerName = prompt("Tên người mượn:");
    let bookName = prompt("Tên sách:");
    let borrowDate = parseInt(prompt("Số ngày mượn (1 - 30):"));

    if (borrowDate > 14) {
        alert("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        alert("Mượn thành công");
    }

    total++;
}

console.log("Tổng số lượt mượn: " + total);
