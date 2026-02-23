let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = ["Nguyễn Văn A", "Trần Thị B", "Lê Văn C", "Phạm Văn D", "Hoàng Thị E"];
let playerJerseyNumbers = [10, 7, 8, 9, 11];

function printTeamRoster() {
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerNames[i]} - ${playerJerseyNumbers[i]}`);
    }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    let findId = prompt('Nhập mã cầu thủ muốn cập nhật')
    if (playerIds.indexOf(findId) == -1) {
        alert('Không tìm thấy cầu thủ với mã này!')
    } else {
        let newName = prompt('nhập tên mới cho cầu thủ')
        let newJerseyNumbers = +prompt('nhập số áo mới')
        playerNames[playerIds.indexOf(findId)] = newName
        playerJerseyNumbers[playerIds.indexOf(findId)] = newJerseyNumbers
    }
}

updatePlayerNameAndJersey()
printTeamRoster()