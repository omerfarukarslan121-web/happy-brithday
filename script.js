const content = document.getElementById("content");
const confetti = document.getElementById("confetti");

let stage = 0;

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
    <div class="cake">🎂</div>
    <h1>İyi ki doğdun!</h1>
    <h2>Esma Tiryaki</h2>
    <p>Aramızda ne yaşanmış olursa olsun,
    bugün senin günün.
    Yeni yaşının sana mutluluk, huzur
    ve birbirinden güzel anılar
    getirmesini diliyorum.</p>
    <p><strong>Güzel bir yaş geçirmen dileğiyle.</strong></p>
    <div class="sparkle">✦</div>
    `
];

function celebrate() {
    const symbols = ["✦", "✨", "🎉", "⭐", "●"];

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 1.5 + "s";

        confetti.appendChild(particle);

        setTimeout(() => particle.remove(), 4500);
    }
}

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

content.addEventListener("click", nextScreen);