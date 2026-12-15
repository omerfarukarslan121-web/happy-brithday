const content = document.getElementById("content");
const confetti = document.getElementById("confetti");

let stage = 0;
let letterOpened = false;

// AÇILIŞ ANİMASYONU
content.style.animation = "appear 1.2s ease";

// RENKLİ HAREKETLİ YILDIZLAR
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

        const color =
            colors[Math.floor(Math.random() * colors.length)];

        star.style.color = color;
        star.style.left = Math.random() * 100 + "%";
        star.style.fontSize = (9 + Math.random() * 17) + "px";
        star.style.animationDuration = (8 + Math.random() * 14) + "s";
        star.style.animationDelay = (Math.random() * 15) + "s";
        star.style.textShadow =
            `0 0 8px ${color}, 0 0 16px ${color}`;

        background.appendChild(star);
    }
}

createStars();

// MEKTUP ANİMASYONU
const letterStyle = document.createElement("style");

letterStyle.textContent = `
.envelope-area {
    margin: 25px auto;
    cursor: pointer;
}

.envelope {
    font-size: 100px;
    animation: envelopeFloat 2s infinite ease-in-out;
}

.letter-paper {
    display: none !important;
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
    display: block !important;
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
`;

document.head.appendChild(letterStyle);

// EKRANLAR
const screens = [
    `
    <div class="sparkle">✦</div>
    <h1>Merhaba Esma!</h1>
    <p>Bugün senin için küçük bir sürpriz hazırladım.</p>
    <button>Devam et ✨</button>
    `,

    `
    <div class="sparkle">✧</div>
    <h1>Küçük bir dilek...</h1>
    <p>Yeni yaşında yüzünü güldüren,
    seni mutlu eden çok güzel şeyler olsun.</p>
    <button>Bir sonraki sürpriz</button>
    `,

    `
    <div class="gift">🎁</div>
    <h1>Sana küçük bir hediye!</h1>
    <p>Umarım yeni yaşın birbirinden güzel
    sürprizlerle dolu olur.</p>
    <button>Devam et</button>
    `,

    `
    <div class="sparkle">✨</div>
    <h1>Biraz kutlama zamanı!</h1>
    <p>Bugün güzel şeyleri hak ettiğin
    özel bir gün.</p>
    <button>Son bir sürpriz...</button>
    `,

    `
    <div class="sparkle">✦</div>
    <h1>Sana bir mektup...</h1>
    <p>Son bir küçük sürpriz daha var.</p>

    <div class="envelope-area">
        <div class="envelope">💌</div>
    </div>

    <button id="openLetter">Mektubu aç ✨</button>

    <div class="letter-paper" id="letterPaper"
         style="display:none;">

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
            <s>Ömer</s>
            <strong>Faruk Arslan</strong>
        </div>

    </div>
    `
];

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

// MEKTUBU AÇ
function openLetter() {
    if (letterOpened) return;

    letterOpened = true;

    const paper = document.getElementById("letterPaper");
    const envelope = document.querySelector(".envelope");
    const button = document.getElementById("openLetter");

    envelope.style.display = "none";
    button.style.display = "none";

    paper.classList.add("opened");
}

// SONRAKİ EKRAN
function nextScreen() {
    if (stage >= screens.length - 1) return;

    stage++;

    content.style.animation = "none";
    content.offsetHeight;

    content.innerHTML = screens[stage];

    content.style.animation = "appear 0.7s ease";

    if (stage === 4) {
        celebrate();
    }
}

// TIKLAMA KONTROLÜ
content.addEventListener("click", function(event) {

    if (stage === 4) {
        if (event.target.closest("#openLetter")) {
            openLetter();
        }

        return;
    }

    nextScreen();
});
