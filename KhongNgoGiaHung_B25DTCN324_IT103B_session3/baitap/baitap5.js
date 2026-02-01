let totalRequest = 0;
let successRequest = 0;
let rejectedRequest = 0;
let pendingRequest = 0;

while (true) {

    let choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)")
        .trim()
        .toLowerCase();

    if (choice === "không") {
        break;
    }

    if (choice !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let readerName = prompt("Tên bạn đọc:");
    let bookCode = prompt("Mã sách muốn đặt trước:");
    let bookName = prompt("Tên sách (chỉ tham khảo):");

    let waitDays;
    do {
        waitDays = Number(prompt("Số ngày dự kiến chờ (≥ 1):"));
    } while (!Number.isInteger(waitDays) || waitDays < 1);

    let priority;
    do {
        priority = Number(
            prompt(
                "Ưu tiên:\n" +
                "1 - Sinh viên bình thường\n" +
                "2 - Giảng viên / Nghiên cứu sinh\n" +
                "3 - Nhân viên thư viện / Đặc cách"
            )
        );
    } while (![1, 2, 3].includes(priority));

    if (waitDays > 45) {
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        rejectedRequest++;
    }
    else if (priority === 3) {
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        successRequest++;
    }
    else if (priority === 2 && waitDays <= 30) {
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        successRequest++;
    }
    else if (priority === 1 && waitDays <= 21) {
        console.log("Đặt trước thành công");
        successRequest++;
    }
    else {
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        pendingRequest++;
    }

    totalRequest++;
}

console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số yêu cầu đã xử lý:", totalRequest);
console.log("Số yêu cầu đặt trước thành công:", successRequest);
console.log("Số yêu cầu bị từ chối:", rejectedRequest);
console.log("Số yêu cầu chờ xét duyệt:", pendingRequest);

alert(
    "BÁO CÁO CUỐI CA\n" +
    "Tổng yêu cầu: " + totalRequest + "\n" +
    "Đặt thành công: " + successRequest + "\n" +
    "Bị từ chối: " + rejectedRequest + "\n" +
    "Chờ xét duyệt: " + pendingRequest
);
