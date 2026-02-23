let playerIds = [];
let playerPositions = [];

let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");
for (let i = 0; i < n; i++) {
    let id;

    do {
        id = prompt(`Nhập mã cầu thủ thứ ${i + 1}:`);
        if (playerIds.includes(id)) {
            alert("Mã cầu thủ đã tồn tại, vui lòng nhập mã khác!");
        }
    } while (playerIds.includes(id));

    let choice;
    let position;

    do {
        choice = +prompt(
            "Chọn vị trí cầu thủ:\n" +
            "1. Thủ môn\n" +
            "2. Hậu vệ\n" +
            "3. Tiền vệ\n" +
            "4. Tiền đạo"
        );
    } while (choice < 1 || choice > 4);

    switch (choice) {
        case 1:
            position = "Thủ môn";
            break;
        case 2:
            position = "Hậu vệ";
            break;
        case 3:
            position = "Tiền vệ";
            break;
        case 4:
            position = "Tiền đạo";
            break;
    }

    playerIds.push(id);
    playerPositions.push(position);
}

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ)`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}

function findPlayersByPosition() {
    let index = prompt('Nhập cầu thủ cần tìm');
    let count = 0;
    let indexes = "";
    for (let i = 0; i < playerPositions.length; i++) {
        if (index == playerPositions[i]) {
            count++
            indexes += playerPositions[i]
        }
    }
    console.log(`Số cầu thủ ở vị trí ${index}: ${count}`);
    console.log(`Các chỉ số cầu thủ ở vị trí ${index}: ${indexes}`);
}

printTeamRoster();
findPlayersByPosition();