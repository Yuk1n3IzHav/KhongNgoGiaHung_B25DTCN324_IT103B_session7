let players = [];
let goals = [];

function addPlayer(name, goal) {
    players.push(name);
    goals.push(goal);
    alert(`=> Đã thêm ${name} thành công.`);
}

function showSquad() {
    console.log("--- DANH SÁCH ĐỘI HÌNH ---");
    for (let i = 0; i < players.length; i++) {
        console.log(`${i + 1}. ${players[i]} - ${goals[i]} bàn`);
    }
    alert("Đã in danh sách đội bóng");
}

const getTotalGoals = function () {
    let total = 0;
    for (let i = 0; i < goals.length; i++) {
        total += goals[i];
    }
    return total;
};

function findMostGoals(goalsArray) {
    let max = goalsArray[0];
    for (let i = 1; i < goalsArray.length; i++) {
        if (goalsArray[i] > max) {
            max = goalsArray[i];
        }
    }
    return max;
}

let choice;
do {
    choice = +prompt(
        "--- QUẢN LÝ ĐỘI BÓNG ---\n" +
        "1. Nhập cầu thủ mới\n" +
        "2. Xem danh sách đội hình\n" +
        "3. Xem thành tích toàn đội\n" +
        "4. Tìm Vua phá lưới\n" +
        "0. Thoát"
    );

    switch (choice) {
        case 1:
            let name, goal
            do {
                name = prompt("Nhập tên cầu thủ:");
                if (name.trim() === "") {
                    alert('Không được để trống')
                }
            } while (name.trim() === "")

            do {
                goal = +prompt("Nhập số bàn thắng:");
                if (!Number.isInteger(goal) || goal <= 0) {
                    alert('Phải là số nguyên dương')
                }
            } while (!Number.isInteger(goal) || goal <= 0)

            addPlayer(name, goal);
            break;

        case 2:
            if (players.length === 0) {
                alert("Đội bóng chưa có cầu thủ nào!");
            } else {
                showSquad();
            }
            break;

        case 3:
            if (goals.length === 0) {
                alert("Đội bóng chưa có cầu thủ nào!");
            } else {
                let totalGoals = getTotalGoals();
                alert(`=> Tổng số bàn thắng của cả đội là:  ${totalGoals}`);
            }
            break;

        case 4:
            if (goals.length === 0) {
                alert("Đội bóng chưa có cầu thủ nào!");
            } else {
                let maxGoals = findMostGoals(goals);
                alert(`=> Vua phá lưới hiện tại ghi được: ${maxGoals} bàn`);
            }
            break;

        case 0:
            alert("Thoát chương trình.");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
    }
} while (choice !== 0);