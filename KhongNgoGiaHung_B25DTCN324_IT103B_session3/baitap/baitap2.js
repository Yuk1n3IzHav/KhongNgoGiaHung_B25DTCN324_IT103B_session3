let bookReturn = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));

let totalReturn = 0;
let lateReturn = 0;

for (let i = 1; i <= bookReturn; i++) {
    let customerName = prompt("Nhập tên người trả");
    let bookName = prompt("Nhập tên sách");
    do {
        borrowDays = Number(prompt("Số ngày đã mượn"));

        if (!Number.isInteger(borrowDays)) {
            alert("Không hợp lệ! Vui lòng nhập số nguyên!");
        }

    } while (!Number.isInteger(borrowDays));
    if (borrowDays <= 14) {
        alert("Trả đúng hạn");
    }
    else if (borrowDays == 15 && borrowDays <= 21) {
        alert("Trả muộn nhẹ! Phạt nhắc nhở!");
        lateReturn++;
    }
    else if (borrowDays > 21) {
        alert("Quá hạn nghiệm trọng! Cần ghi biên bản phạt!");
        lateReturn++;
    }

    totalReturn++;
}

console.log("Tổng số lượt trả sách: ", totalReturn);
console.log("Số lượt trả muộn: ", lateReturn);