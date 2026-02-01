
let totalFeedback = 0;

let seriousComplaints = 0;   
let mediumComplaints = 0;    
let lightComplaints = 0;    
let improvementSuggestions = 0;
let positiveFeedback = 0;

while (true) {
    let hasFeedback = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

    if (hasFeedback.toLowerCase() === "không") {
        break; 
    }

    let readerName;
    do {
        readerName = prompt("Nhập tên bạn đọc (không được để trống):");
    } while (!readerName || readerName.trim() === "");

    let cardId = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

    let feedbackType = parseInt(prompt(
        "Nhập loại phản hồi:\n1 = Phàn nàn / Khiếu nại\n2 = Đề xuất cải thiện\n3 = Phản hồi tích cực"
    ));

    let severity = null;
    if (feedbackType === 1) {
        severity = parseInt(prompt(
            "Nhập mức độ nghiêm trọng:\n1 = Nhẹ\n2 = Trung bình\n3 = Nghiêm trọng"
        ));
    }

    let content = prompt("Nhập nội dung ngắn gọn (tham khảo):");

    totalFeedback++;

    if (feedbackType === 1 && severity === 3) {
        alert("Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
        seriousComplaints++;

    } else if (feedbackType === 1 && severity === 2) {
        alert("Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
        mediumComplaints++;

    } else if (feedbackType === 1 && severity === 1) {
        alert("Xử lý ngay tại quầy - Khiếu nại nhẹ");
        lightComplaints++;

    } else if (feedbackType === 2) {
        alert("Cảm ơn! Đề xuất đã được ghi nhận");
        improvementSuggestions++;

    } else if (feedbackType === 3) {
        alert("Cảm ơn bạn đã phản hồi tích cực!");
        positiveFeedback++;

    } else {
        alert("Phản hồi không hợp lệ, vui lòng kiểm tra lại");
    }
}

document.writeln("Tổng số phản hồi/khiếu nại đã xử lý:", totalFeedback);
document.writeln("Số khiếu nại nghiêm trọng (mức 3):", seriousComplaints);
document.writeln("Số khiếu nại trung bình (mức 2):", mediumComplaints);
document.writeln("Số khiếu nại nhẹ (mức 1):", lightComplaints);
document.writeln("Số đề xuất cải thiện:", improvementSuggestions);
document.writeln("Số phản hồi tích cực:", positiveFeedback);