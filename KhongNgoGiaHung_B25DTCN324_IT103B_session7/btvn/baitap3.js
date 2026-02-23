
let players = [];

let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");

for (let i = 0; i < n; i++) {
    let code = prompt("Nhập mã cầu thủ:");
    let name = prompt("Nhập tên cầu thủ:");

    let posNumber = +prompt(
        "Chọn vị trí:\n1. Thủ môn\n2. Hậu vệ\n3. Tiền vệ\n4. Tiền đạo"
    );

    let position = "";
    switch (posNumber) {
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

    players.push(`${code}-${name}-${position}`);
}

function printTeamRoster() {
    for (let i = 0; i < players.length; i++) {
        let info = players[i].split("-");
        console.log(`${i + 1}. Mã: ${info[0]} | Tên: ${info[1]} | Vị trí: ${info[2]}`);
    }
}

function pushPlayer(name, position) {
    let code = prompt("Nhập mã cầu thủ:");
    players.push(`${code}-${name}-${position}`);
}

printTeamRoster()
pushPlayer(name, position)
