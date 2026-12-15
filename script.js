const content = document.getElementById("content");
const confetti = document.getElementById("confetti");

let stage = 0;
let placedViolins = [];
let gameFinished = false;
let letterOpened = false;

// AÇILIŞ ANİMASYONU
content.style.animation = "appear 1.2s ease";

// YILDIZLAR
function createStars() {
    const background = document.querySelector(".background");
    const symbols = ["✦", "✧", "⋆", "★", "✶"];

    const colors = [
        "#d9a7ff",
        "#9edcff",
        "#ffe58f",
        "#ffffff",
        "#ffadd2",
        "#a8f0d0"
    ];

    for (let i = 0; i < 65; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        const color = colors[Math.floor(Math.random() * colors.length)];

        star.style.color = color;
        star.style.left = Math.random() * 100 + "%";
        star.style.fontSize = (9 + Math.random() * 17) + "px";
        star.style.animationDuration = (8 + Math.random() * 14) + "s";
        star.style.animationDelay = (Math.random() * 15) + "s";
        star.style.textShadow = `0 0 8px ${color}, 0 0 16px ${color}`;

        background.appendChild(star);
    }
}

createStars();

// MEKTUP ANİMASYONU
const letterStyle = document.createElement("style");

letterStyle.textContent = `
.envelope-area {
    margin: 25px auto;
}

.envelope {
    font-size: 100px;
    animation: envelopeFloat 2s infinite ease-in-out;
}

.letter-paper {
    display: none;
    margin-top: 20px;
    padding: 18px 15px;
    background: #fffafc;
    border: 1px solid #f3c5d9;
    border-radius: 15px;
    color: #94647c;
    line-height: 1.55;
    text-align: left;
}

.letter-paper.opened {
    display: block;
    animation: letterOpen 1s ease forwards;
}

.letter-paper p {
    font-size: 13.5px;
    line-height: 1.55;
    margin-bottom: 11px;
    color: #94647c;
}

.letter-paper h2 {
    text-align: center;
    color: #d65b91;
    font-size: 21px;
    margin-bottom: 14px;
}

.letter-signature {
    text-align: right;
    margin-top: 18px;
    color: #bd5484;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
}

.letter-signature strong {
    font-size: 17px;
    color: #d65b91;
}

@keyframes envelopeFloat {
    50% {
        transform: translateY(-9px);
    }
}

@keyframes letterOpen {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.9);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* KEMANIN SATIR VE SÜTUNUNDAKİ KAPALI KARELER */
.violin-cell.cell-blocked {
    opacity: 0.22;
    filter: grayscale(1);
    background: #b8a58e !important;
    cursor: not-allowed;
    pointer-events: none;
}
`;

document.head.appendChild(letterStyle);

// EKRANLAR
const screens = [

    // 0 - AÇILIŞ
    `
    <div class="sparkle">✦</div>
    <h1>Merhaba Esma!</h1>
    <p>Bugün senin için küçük bir sürpriz hazırladım.</p>
    <button>Devam et ✨</button>
    `,

    // 1 - DİLEK
    `
    <div class="sparkle">✧</div>
    <h1>Küçük bir dilek...</h1>
    <p>
    Yeni yaşında yüzünü güldüren,
    seni mutlu eden çok güzel şeyler olsun.
    </p>
    <button>Bir sonraki sürpriz</button>
    `,

    // 2 - HEDİYE
    `
    <div class="gift">🎁</div>
    <h1>Sana küçük bir hediye!</h1>
    <p>
    Umarım yeni yaşın birbirinden güzel
    sürprizlerle dolu olur.
    </p>
    <button>Hediyeyi aç ✨</button>
    `,

    // 3 - KEMAN OYUNU
    `
    <div class="violin-game">

        <div class="violin-icon">🎻</div>

        <h1>Gizli Kemanları Bul!</h1>

        <p>
        8×8 oyun tahtasında saklanan 8 kemanı
        doğru karelere yerleştir.
        </p>

        <div class="game-rules">
            Her satırda yalnızca 1 keman olmalı.<br>
            Her sütunda yalnızca 1 keman olmalı.<br>
            Her renkli bölgede yalnızca 1 keman olmalı.<br>
            Kemanlar çapraz olarak birbirine komşu olmamalı.
        </div>

        <div class="game-counter">
            Yerleştirilen keman:
            <strong id="violinCount">0 / 8</strong>
        </div>

        <div id="violinBoard" class="violin-board"></div>

        <p id="gameMessage" class="game-message">
            Boş karelere dokunarak kemanları yerleştir.
        </p>

        <button id="resetGame">Yeniden başla</button>

    </div>
    `
];

// EKRAN DEĞİŞTİRME
function showScreen(index) {

    stage = index;

    content.style.animation = "none";
    content.offsetHeight;

    content.innerHTML = screens[index];

    content.style.animation = "appear 0.7s ease";

    if (index === 3) {
        document.body.classList.add("violin-mode");
        setupViolinGame();
    }
}

// SONRAKİ EKRAN
function nextScreen() {

    if (stage === 0 || stage === 1) {
        showScreen(stage + 1);
    }

    else if (stage === 2) {
        showScreen(3);
    }
}

// KEMAN TAHTASINI OLUŞTUR
function setupViolinGame() {

    const board = document.getElementById("violinBoard");

    board.innerHTML = "";
    placedViolins = [];
    gameFinished = false;

    updateViolinCount();

    document.getElementById("gameMessage").textContent =
        "Boş karelere dokunarak kemanları yerleştir.";

    for (let row = 0; row < 8; row++) {

        for (let col = 0; col < 8; col++) {

            const cell = document.createElement("button");

            const region =
                Math.floor(row / 2) * 2 +
                Math.floor(col / 4);

            cell.className = `violin-cell region-${region}`;
            cell.type = "button";

            cell.dataset.row = row;
            cell.dataset.col = col;

            board.appendChild(cell);
        }
    }

    // TAHTAYI BAŞLANGIÇTA GÜNCELLE
    updateViolinBoard();
}

// KEMAN TAHTASINI GÜNCELLE
// YERLEŞTİRİLEN KEMANIN SATIR VE SÜTUNUNU KAPAT
function updateViolinBoard() {

    const cells = document.querySelectorAll(".violin-cell");

    cells.forEach(cell => {

        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        // Önce eski işaretleri temizle
        cell.classList.remove("cell-blocked");
        cell.classList.remove("violin-placed");

        // Bu karede keman var mı?
        const violinHere = placedViolins.some(v =>
            v.row === row && v.col === col
        );

        if (violinHere) {

            cell.textContent = "🎻";
            cell.classList.add("violin-placed");

            return;
        }

        cell.textContent = "";

        // Herhangi bir kemanın aynı satırında veya sütununda mı?
        const blocked = placedViolins.some(v => {

            return (
                v.row === row ||
                v.col === col
            );
        });

        if (blocked) {
            cell.classList.add("cell-blocked");
        }
    });

    updateViolinCount();
}

// KEMAN YERLEŞTİRME
function toggleViolin(row, col, cell) {

    if (gameFinished) return;

    const existing = placedViolins.find(
        v => v.row === row && v.col === col
    );

    // KEMANI KALDIR
    if (existing) {

        placedViolins = placedViolins.filter(
            v => v !== existing
        );

        // Keman kaldırılınca satır ve sütunları tekrar aç
        updateViolinBoard();

        document.getElementById("gameMessage").textContent =
            "Keman kaldırıldı. Başka bir kare deneyebilirsin.";

        return;
    }

    if (placedViolins.length >= 8) return;

    // KAPALI KAREYE KEMAN YERLEŞTİRİLEMEZ
    if (cell.classList.contains("cell-blocked")) {
        return;
    }

    const region =
        Math.floor(row / 2) * 2 +
        Math.floor(col / 4);

    // KURAL KONTROLÜ
    const conflict = placedViolins.some(v => {

        const otherRegion =
            Math.floor(v.row / 2) * 2 +
            Math.floor(v.col / 4);

        return (
            v.row === row ||
            v.col === col ||
            otherRegion === region ||
            (
                Math.abs(v.row - row) === 1 &&
                Math.abs(v.col - col) === 1
            )
        );
    });

    const message = document.getElementById("gameMessage");

    if (conflict) {

        message.textContent =
            "Bu kare kurallara uygun değil. Başka bir kare dene.";

        return;
    }

    // KEMANI YERLEŞTİR
    placedViolins.push({ row, col });

    // YENİ KEMANA GÖRE SATIR VE SÜTUNLARI KAPAT
    updateViolinBoard();

    message.textContent =
        "Güzel gidiyorsun! Devam et. 🎻";

    checkViolinWin();
}

// KEMAN SAYISI
function updateViolinCount() {

    const counter = document.getElementById("violinCount");

    if (counter) {
        counter.textContent =
            `${placedViolins.length} / 8`;
    }
}

// OYUN KAZANILDI MI?
function checkViolinWin() {

    if (placedViolins.length !== 8) return;

    gameFinished = true;

    celebrate();

    setTimeout(() => {
        showCongratulations();
    }, 700);
}

// TEBRİK EKRANI
function showCongratulations() {

    stage = 4;

    document.body.classList.remove("violin-mode");

    content.style.animation = "none";
    content.offsetHeight;

    content.innerHTML = `
        <div class="congratulation-icon">🏆</div>

        <h1>Tebrikler!</h1>

        <p>
        Bütün kemanları doğru yerleştirdin.
        Seni küçük bir ödül bekliyor!
        </p>

        <div class="gift">🎁</div>

        <button id="openReward">
            Ödülünü aç ✨
        </button>
    `;

    content.style.animation = "appear 0.8s ease";
}

// ÖDÜL OLARAK MEKTUP
function showLetter() {

    stage = 5;

    letterOpened = false;

    content.style.animation = "none";
    content.offsetHeight;

    content.innerHTML = `
        <div class="sparkle">✦</div>

        <h1>Sana bir mektup...</h1>

        <div class="envelope-area">
            <div class="envelope">✨</div>
        </div>

        <button id="openLetter">
            Mektubu aç ✨
        </button>

        <div class="letter-paper" id="letterPaper">

            <h2>Merhaba Esma,</h2>

            <p>
            Öncelikle iyi ki doğdun. Sevdiklerinle birlikte
            nice mutlu, sağlıklı ve huzurlu senelerin olsun.
            </p>

            <p>
            Bu siteyi senin için hazırladım. Umarım gördüğünde
            yüzünde küçük de olsa bir tebessüm oluşturur.
            </p>

            <p>
            Biliyorum, aramızda tatsız olaylar yaşandı.
            Geçmişte yaşananları değiştirmek mümkün değil.
            Belki bu siteyi hazırlamam veya sana mesaj atmam
            seni şaşırtmış, hatta rahatsız etmiş olabilir.
            Eğer böyle hissettirdiysem özür dilerim.
            </p>

            <p>
            Bugün senin doğum günün ve ben sadece yeni yaşını
            kutlamak istedim. Bu küçük sürprizi gördüğünde
            biraz olsun sevindiysen benim için yeterli.
            </p>

            <p>
            Umarım yeni yaşın sana huzur, mutluluk ve güzel
            başlangıçlar getirir. Hayatında her şey gönlünce olsun.
            </p>

            <p>
            Kendine iyi bak. Görüşürüz Esma.
            </p>

            <div class="letter-signature">
                Ömer</>
                <strong>Faruk Arslan</strong>
            </div>

        </div>
    `;

    content.style.animation = "appear 0.8s ease";
}

// MEKTUBU AÇ
function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    const paper = document.getElementById("letterPaper");
    const envelope = document.querySelector(".envelope");
    const button = document.getElementById("openLetter");

    if (!paper || !envelope || !button) return;

    envelope.style.display = "none";
    button.style.display = "none";

    paper.classList.add("opened");
}

// KUTLAMA EFEKTİ
function celebrate() {

    const symbols = ["✦", "✨", "🎉", "⭐", "●"];

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay =
            Math.random() * 1.5 + "s";

        confetti.appendChild(particle);

        setTimeout(() => particle.remove(), 4500);
    }
}

// TÜM TIKLAMALAR
content.addEventListener("click", function(event) {

    // AÇILIŞ, DİLEK VE HEDİYE EKRANLARI
    if (stage <= 2) {

        nextScreen();

        return;
    }

    // KEMAN OYUNU
    if (stage === 3) {

        if (event.target.closest("#resetGame")) {
            setupViolinGame();
            return;
        }

        const cell = event.target.closest(".violin-cell");

        if (cell) {

            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.col);

            toggleViolin(row, col, cell);
        }

        return;
    }

    // TEBRİK EKRANI VE ÖDÜL BUTONU
    if (stage === 4) {

        if (event.target.closest("#openReward")) {
            showLetter();
        }

        return;
    }

    // MEKTUP EKRANI
    if (stage === 5) {

        if (event.target.closest("#openLetter")) {
            openLetter();
        }

        return;
    }
});
