let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
]

function printTeamRoster() {
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(`${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`);
    }
}

function countPlayerByPostion(players) {
    let count = {};

    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];

        if (count[position]) {
            count[position]++;
        } else {
            count[position] = 1;
        }
    }

    console.log("SỐ LƯỢNG CẦU THỦ THEO VỊ TRÍ:");
    for (let key in count) {
        console.log(`${key}: ${count[key]}`);
    }
}

function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];
        if (position === "Thủ môn") {
            console.log("Đội bóng có thủ môn");
            return;
        }
    }
    console.log("Đội bóng không có thủ môn");
}

printTeamRoster();
countPlayerByPostion(players);
hasGoalkeeper();