
// PAGE NAVIGATION

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    if (page === "shop") {
        updateShop();
    }
}


// COINS AND SAVING

let coins = Number(localStorage.getItem("coins")) || 250;

function updateCoins() {
    document.getElementById("coins").innerText = coins;
    document.getElementById("shopCoins").innerText = coins;
    localStorage.setItem("coins", coins);
}


// TIC TAC TOE GAME

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let onlineDemo = false;

const cells = document.querySelectorAll(".cell");

const winningCombinations = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function startOffline() {
    onlineDemo = false;
    document.getElementById("player1").innerText = "✕ Player 1";
    document.getElementById("player2").innerText = "○ Player 2";
    resetGame();
    showPage("game");
}

function startOnline() {
    alert("Online matchmaking requires a multiplayer server. This demo cannot connect to real players yet.");
}

function playGame(index) {

    if (board[index] !== "" || gameOver) return;

    board[index] = currentPlayer;

    cells[index].innerText = currentPlayer;
    cells[index].classList.toggle("o", currentPlayer === "O");

    checkWinner();

    if (!gameOver) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";

        document.getElementById("turn").innerText =
            currentPlayer === "X"
            ? "Player 1's Turn"
            : "Player 2's Turn";
    }
}

function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            gameOver = true;

            combination.forEach(i => {
                cells[i].classList.add("winner");
            });

            document.getElementById("result").innerText =
                "🎉 Player " + currentPlayer + " Wins! +30 Coins";

            coins += 30;
            updateCoins();

            return;
        }
    }

    if (board.every(cell => cell !== "")) {

        gameOver = true;

        document.getElementById("result").innerText =
            "🤝 It's a Draw! +10 Coins";

        coins += 10;
        updateCoins();
    }
}

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => playGame(index));
});

function resetGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameOver = false;

    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove("o", "winner");
    });

    document.getElementById("turn").innerText =
        "Player 1's Turn";

    document.getElementById("result").innerText = "";
}


// FRIENDS SYSTEM

let friends = JSON.parse(localStorage.getItem("friends")) || [];

function addFriend() {

    let name = document.getElementById("friendName").value.trim();
    let nick = document.getElementById("nickname").value.trim();

    if (!name) {
        alert("Please enter your friend's name!");
        return;
    }

    friends.push({
        name: name,
        nickname: nick || name
    });

    localStorage.setItem("friends", JSON.stringify(friends));

    document.getElementById("friendName").value = "";
    document.getElementById("nickname").value = "";

    displayFriends();
}

function displayFriends() {

    const list = document.getElementById("friendList");

    list.innerHTML = "";

    friends.forEach((friend, index) => {

        let div = document.createElement("div");
        div.className = "friend";

        let name = document.createElement("span");
        name.innerText =
            "👤 " + friend.nickname + " (" + friend.name + ")";

        let remove = document.createElement("button");
        remove.innerText = "Remove";

        remove.onclick = () => {
            friends.splice(index, 1);
            localStorage.setItem("friends", JSON.stringify(friends));
            displayFriends();
        };

        div.append(name, remove);
        list.appendChild(div);
    });
}


// SKIN STORE

const skins = [
    {name: "Neon Pink", price: 0, color: "#ff58a6"},
    {name: "Ocean Blue", price: 100, color: "#42e8e0"},
    {name: "Golden Star", price: 150, color: "#ffe66d"},
    {name: "Purple Galaxy", price: 200, color: "#b78aff"},
    {name: "Lime Blast", price: 250, color: "#c6f36b"},
    {name: "Fire Red", price: 300, color: "#ff665e"}
];

let unlocked = JSON.parse(localStorage.getItem("unlockedSkins")) || [0];

let selectedSkin = Number(localStorage.getItem("selectedSkin")) || 0;

function updateShop() {

    let list = document.getElementById("skinList");

    list.innerHTML = "";

    skins.forEach((skin, index) => {

        let div = document.createElement("div");
        div.className = "skin";

        let sample = document.createElement("div");
        sample.className = "skin-symbol";
        sample.style.color = skin.color;
        sample.innerText = "✕  ○";

        let title = document.createElement("h3");
        title.innerText = skin.name;

        let button = document.createElement("button");

        if (selectedSkin === index) {
            button.innerText = "✓ Equipped";
        }
        else if (unlocked.includes(index)) {
            button.innerText = "Equip Skin";
        }
        else {
            button.innerText = "🪙 " + skin.price + " Unlock";
        }

        button.onclick = () => {

            if (!unlocked.includes(index)) {

                if (coins < skin.price) {
                    alert("Not enough coins! Play more games.");
                    return;
                }

                coins -= skin.price;
                unlocked.push(index);

                localStorage.setItem(
                    "unlockedSkins",
                    JSON.stringify(unlocked)
                );
            }

            selectedSkin = index;

            localStorage.setItem("selectedSkin", index);

            updateCoins();
            updateShop();
        };

        div.append(sample, title, button);
        list.appendChild(div);
    });

    applySkin();
}

function applySkin() {

    cells.forEach(cell => {
        cell.style.color = skins[selectedSkin].color;
    });
}


// INITIALISE

updateCoins();
displayFriends();
updateShop();
