let totalBooks = 0;
let lostBooks = 0;
let outOfStockBooks = 0;
let manyStockBooks = 0;
let normalStockBooks = 0;

while (true) {

    let choice = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)")
        .trim()
        .toLowerCase();

    if (choice === "không") {
        break;
    }

    if (choice !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let bookId;
    do {
        bookId = prompt("Nhập mã sách (không được để trống):").trim();
    } while (bookId === "");

    let bookName = prompt("Nhập tên sách:");

    let quantity;
    do {
        quantity = Number(prompt("Số lượng thực tế trong kho (≥ 0):"));
    } while (!Number.isInteger(quantity) || quantity < 0);

    let status;
    do {
        status = Number(
            prompt(
                "Tình trạng sách:\n" +
                "1 - Bình thường\n" +
                "2 - Mất"
            )
        );
    } while (status !== 1 && status !== 2);

    if (status === 2) {
        alert("Kết quả: SÁCH MẤT");
        lostBooks++;
    }
    else if (status === 1 && quantity === 0) {
        alert("Kết quả: SÁCH HẾT HÀNG");
        outOfStockBooks++;
    }
    else if (status === 1 && quantity >= 10) {
        alert("Kết quả: SÁCH TỒN KHO NHIỀU");
        manyStockBooks++;
    }
    else {
        alert("Kết quả: SÁCH TỒN KHO BÌNH THƯỜNG");
        normalStockBooks++;
    }

    totalBooks++;
}

console.log("TỔNG KẾT KIỂM KÊ");
console.log("Tổng số sách đã kiểm kê:", totalBooks);
console.log("Số sách mất:", lostBooks);
console.log("Số sách hết hàng:", outOfStockBooks);
console.log("Số sách tồn kho nhiều:", manyStockBooks);
console.log("Số sách tồn kho bình thường:", normalStockBooks);

alert(
    "BÁO CÁO KIỂM KÊ\n" +
    "Tổng số sách đã kiểm kê: " + totalBooks + " cuốn\n" +
    "Sách mất: " + lostBooks + " cuốn\n" +
    "Sách hết hàng: " + outOfStockBooks + " cuốn"
);
