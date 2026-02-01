let successCount = 0;
let failCount = 0;

while (true) {

    let request = prompt("Có yêu cầu gia hạn mới không? (có/không)").trim().toLowerCase();

    if (request === "không") {
        break;
    }

    if (request !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let readerName = prompt("Tên bạn đọc:");
    let bookName = prompt("Tên sách:");

    let currentDays;
    do {
        currentDays = Number(prompt("Số ngày đã mượn hiện tại (≥ 1)"));
    } while (!Number.isInteger(currentDays) || currentDays < 1);

    let extendDays;
    do {
        extendDays = Number(prompt("Số ngày muốn gia hạn thêm (≥ 1)"));
    } while (!Number.isInteger(extendDays) || extendDays < 1);

    let totalDays = currentDays + extendDays;

    if (totalDays > 60) {
        alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failCount++;
    }
    else if (currentDays > 45) {
        alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failCount++;
    }
    else if (totalDays <= 30) {
        alert("Gia hạn thành công");
        successCount++;
    }
    else {
        alert("Gia hạn được xem xét nhưng không thuộc diện gia hạn bình thường");
        failCount++;
    }
}

console.log("Số lần gia hạn thành công:", successCount);
console.log("Số lần gia hạn không thành công:", failCount);

alert(
    "KẾT THÚC CA LÀM VIỆC\n" +
    "Gia hạn thành công: " + successCount + "\n" +
    "Gia hạn không thành công: " + failCount
);
