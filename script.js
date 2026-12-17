// ============================================
// DATASPHERE - DATABASE CASE STUDIO
// ============================================

// 1. DATA STUDI KASUS
const caseStudies = [
    {
        id: "perpustakaan",
        icon: "📚",
        title: "Library Management",
        category: "Education",
        description: "Sistem untuk mengelola buku, anggota, dan peminjaman.",
        details: "Database perpustakaan membantu petugas mencatat koleksi buku, data anggota, serta transaksi peminjaman secara akurat."
    },
    {
        id: "sekolah",
        icon: "🎓",
        title: "School Information",
        category: "Academic",
        description: "Sistem pengelolaan siswa, guru, dan kelas.",
        details: "Database sekolah menyimpan informasi akademik agar data siswa, guru, dan nilai dapat dikelola secara terstruktur."
    },
    {
        id: "toko",
        icon: "🛒",
        title: "Online Store",
        category: "Business",
        description: "Sistem untuk mengelola produk dan transaksi penjualan.",
        details: "Database toko online digunakan untuk mengatur katalog produk, pelanggan, pesanan, dan total transaksi."
    }
];

// 2. DATA STRUKTUR TABEL
const databaseSchemas = {
    perpustakaan: [
        {
            name: "anggota",
            fields: [
                ["id_anggota", "INT (PK)"],
                ["nama", "VARCHAR(100)"],
                ["alamat", "TEXT"],
                ["tanggal_daftar", "DATE"]
            ]
        },
        {
            name: "buku",
            fields: [
                ["id_buku", "INT (PK)"],
                ["judul", "VARCHAR(150)"],
                ["penulis", "VARCHAR(100)"],
                ["tahun_terbit", "YEAR"]
            ]
        },
        {
            name: "peminjaman",
            fields: [
                ["id_pinjam", "INT (PK)"],
                ["id_anggota", "INT (FK)"],
                ["id_buku", "INT (FK)"],
                ["tanggal_pinjam", "DATE"]
            ]
        }
    ],

    sekolah: [
        {
            name: "siswa",
            fields: [
                ["id_siswa", "INT (PK)"],
                ["nama", "VARCHAR(100)"],
                ["kelas", "VARCHAR(20)"],
                ["jurusan", "VARCHAR(50)"]
            ]
        },
        {
            name: "guru",
            fields: [
                ["id_guru", "INT (PK)"],
                ["nama_guru", "VARCHAR(100)"],
                ["mata_pelajaran", "VARCHAR(100)"]
            ]
        },
        {
            name: "nilai",
            fields: [
                ["id_nilai", "INT (PK)"],
                ["id_siswa", "INT (FK)"],
                ["id_guru", "INT (FK)"],
                ["nilai", "DECIMAL(5,2)"]
            ]
        }
    ],

    toko: [
        {
            name: "pelanggan",
            fields: [
                ["id_pelanggan", "INT (PK)"],
                ["nama", "VARCHAR(100)"],
                ["email", "VARCHAR(100)"]
            ]
        },
        {
            name: "produk",
            fields: [
                ["id_produk", "INT (PK)"],
                ["nama_produk", "VARCHAR(100)"],
                ["harga", "DECIMAL(12,2)"],
                ["stok", "INT"]
            ]
        },
        {
            name: "pesanan",
            fields: [
                ["id_pesanan", "INT (PK)"],
                ["id_pelanggan", "INT (FK)"],
                ["tanggal_pesanan", "DATE"],
                ["total", "DECIMAL(12,2)"]
            ]
        }
    ]
};

// 3. DATA DICTIONARY
const dictionary = [
    {
        term: "Database",
        type: "Core Concept",
        meaning: "Kumpulan data yang disimpan secara terorganisasi agar mudah dikelola dan diakses."
    },
    {
        term: "DBMS",
        type: "Database System",
        meaning: "Perangkat lunak yang digunakan untuk membuat, mengelola, dan mengakses database."
    },
    {
        term: "Table",
        type: "Structure",
        meaning: "Tempat penyimpanan data yang tersusun dalam baris dan kolom."
    },
    {
        term: "Field",
        type: "Structure",
        meaning: "Kolom dalam tabel yang menunjukkan jenis informasi tertentu."
    },
    {
        term: "Record",
        type: "Structure",
        meaning: "Satu baris data yang berisi kumpulan nilai dari beberapa field."
    },
    {
        term: "Primary Key",
        type: "Key",
        meaning: "Kolom yang menjadi identitas unik untuk setiap record dalam tabel."
    },
    {
        term: "Foreign Key",
        type: "Key",
        meaning: "Kolom yang menghubungkan suatu tabel dengan tabel lainnya."
    },
    {
        term: "Relationship",
        type: "Connection",
        meaning: "Hubungan antara dua tabel atau lebih berdasarkan atribut yang saling berkaitan."
    },
    {
        term: "SQL",
        type: "Language",
        meaning: "Bahasa yang digunakan untuk mengelola dan mengambil data dari database."
    }
];

// 4. RENDER STUDI KASUS
const caseContainer = document.getElementById("caseContainer");

function renderCases() {
    caseContainer.innerHTML = caseStudies.map(item => `
        <article class="case-card"> 
            <div class="case-top-row">
                <div class="case-icon">${item.icon}</div>
                <span class="case-category">${item.category}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <button type="button" class="case-button" data-case="${item.id}">
                Explore Case →
            </button>
        </article>
    `).join("");
}

renderCases();

// 5. TOMBOL EXPLORE CASE
const caseSelect = document.getElementById("caseSelect");
const schemaContainer = document.getElementById("schemaContainer");
const caseSummary = document.getElementById("caseSummary");
const sqlPreviewCode = document.getElementById("sqlPreviewCode");
const copySqlBtn = document.getElementById("copySqlBtn");

caseContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-case]");
    if (!button) return;

    const selectedCase = caseStudies.find(
        item => item.id === button.dataset.case
    );
    if (!selectedCase) return;

    caseSelect.value = selectedCase.id;
    renderSchema(selectedCase.id);

    document.getElementById("designer").scrollIntoView({
        behavior: "smooth"
    });
});

// 6. DATABASE DESIGNER & SQL GENERATOR
function generateSqlSnippet(tables) {
    return tables.map(table => {
        const lines = table.fields.map(([col, type]) => {
            const cleanType = type
                .replace("(PK)", "PRIMARY KEY")
                .replace("(FK)", "NOT NULL -- Foreign Key");
            return `    ${col} ${cleanType}`;
        });
        return `CREATE TABLE ${table.name} (\n${lines.join(",\n")}\n);`;
    }).join("\n\n");
}

function renderSchema(caseId) {
    const tables = databaseSchemas[caseId];
    const selectedStudy = caseStudies.find(item => item.id === caseId);

    if (selectedStudy && caseSummary) {
        caseSummary.textContent = selectedStudy.details;
    }

    if (!tables) {
        schemaContainer.innerHTML = "<p>Struktur database tidak ditemukan.</p>";
        sqlPreviewCode.textContent = "";
        return;
    }

    schemaContainer.innerHTML = tables.map(table => `
        <div class="schema-card">
            <div class="schema-header">
                <span>▦</span>
                <h3>${table.name}</h3>
            </div>

            <div class="schema-fields">
                ${table.fields.map(field => {
                    const keyClass = field[1].includes("PK")
                        ? "is-pk"
                        : field[1].includes("FK")
                            ? "is-fk"
                            : "";
                    return `
                        <div class="schema-field">
                            <span>${field[0]}</span>
                            <span class="field-type ${keyClass}">${field[1]}</span>
                        </div>
                    `;
                }).join("")}
            </div>
        </div>
    `).join("");

    sqlPreviewCode.textContent = generateSqlSnippet(tables);
}

caseSelect.addEventListener("change", event => {
    renderSchema(event.target.value);
});

copySqlBtn.addEventListener("click", async () => {
    if (!sqlPreviewCode.textContent) return;
    try {
        await navigator.clipboard.writeText(sqlPreviewCode.textContent);
        copySqlBtn.textContent = "Tersalin ✓";
        setTimeout(() => {
            copySqlBtn.textContent = "Salin SQL";
        }, 1800);
    } catch {
        copySqlBtn.textContent = "Gagal salin";
    }
});

// Tampilan awal
renderSchema(caseSelect.value);

// 7. RENDER DATA DICTIONARY + FILTER PENCARIAN
const dictionaryContainer = document.getElementById("dictionaryContainer");
const dictionarySearch = document.getElementById("dictionarySearch");

function renderDictionary(keyword = "") {
    const query = keyword.trim().toLowerCase();
    const filtered = dictionary.filter(item =>
        item.term.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query) ||
        item.meaning.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        dictionaryContainer.innerHTML = `<p style="color: var(--muted); font-size: 13px;">Istilah "${keyword}" tidak ditemukan.</p>`;
        return;
    }

    dictionaryContainer.innerHTML = filtered.map(item => `
        <article class="dictionary-card">
            <span class="dictionary-type">${item.type}</span>
            <h3>${item.term}</h3>
            <p>${item.meaning}</p>
        </article>
    `).join("");
}

dictionarySearch.addEventListener("input", event => {
    renderDictionary(event.target.value);
});

renderDictionary();

// 8. DESIGN CHALLENGE
const challenges = [
    {
        question: "Apa fungsi utama Primary Key?",
        options: [
            "Menghapus seluruh data",
            "Menjadi identitas unik setiap record",
            "Mengubah warna tabel",
            "Menyimpan gambar"
        ],
        answer: 1,
        explanation: "Primary Key digunakan untuk membedakan setiap record secara unik."
    },
    {
        question: "Apa fungsi Foreign Key?",
        options: [
            "Menghubungkan tabel",
            "Menghapus database",
            "Mengganti nama kolom",
            "Mengurutkan file"
        ],
        answer: 0,
        explanation: "Foreign Key menghubungkan tabel dengan mengacu pada key di tabel lain."
    },
    {
        question: "Apa yang dimaksud dengan record?",
        options: [
            "Nama database",
            "Jenis perangkat lunak",
            "Satu baris data dalam tabel",
            "Bahasa pemrograman"
        ],
        answer: 2,
        explanation: "Record merupakan satu baris data yang berisi nilai dari beberapa field."
    },
    {
        question: "Bahasa yang umum digunakan untuk mengelola database relasional adalah?",
        options: [
            "HTML",
            "CSS",
            "SQL",
            "Photoshop"
        ],
        answer: 2,
        explanation: "SQL digunakan untuk mengelola dan mengambil data dari database relasional."
    },
    {
        question: "Apa fungsi DBMS?",
        options: [
            "Mengedit video",
            "Mengelola database",
            "Membuat animasi",
            "Menggambar ilustrasi"
        ],
        answer: 1,
        explanation: "DBMS merupakan perangkat lunak untuk membuat dan mengelola database."
    }
];

let currentChallenge = 0;
let challengeScore = 0;
let challengeAnswered = false;

const challengeContainer = document.getElementById("challengeContainer");

function renderChallenge() {
    const item = challenges[currentChallenge];
    challengeAnswered = false;
    const progressWidth = ((currentChallenge + 1) / challenges.length) * 100;

    challengeContainer.innerHTML = `
        <div class="challenge-top">
            <span>QUESTION ${currentChallenge + 1} / ${challenges.length}</span>
            <span id="challengeScoreLabel">Score: ${challengeScore}</span>
        </div>

        <div class="challenge-progress">
            <div style="width: ${progressWidth}%"></div>
        </div>

        <h3>${item.question}</h3>

        <div class="challenge-options">
            ${item.options.map((option, index) => `
                <button type="button" class="challenge-option" data-answer="${index}">
                    <span>${String.fromCharCode(65 + index)}.</span>
                    ${option}
                </button>
            `).join("")}
        </div>

        <p id="challengeFeedback" class="challenge-feedback"></p>

        <button type="button" id="nextChallenge" class="primary-btn" disabled>
            ${currentChallenge === challenges.length - 1 ? "Lihat Hasil" : "Pertanyaan Berikutnya"}
        </button>
    `;

    challengeContainer.querySelectorAll("[data-answer]").forEach(button => {
        button.addEventListener("click", () => checkAnswer(Number(button.dataset.answer)));
    });

    document.getElementById("nextChallenge").addEventListener("click", nextChallenge);
}

function checkAnswer(selectedIndex) {
    if (challengeAnswered) return;
    challengeAnswered = true;

    const item = challenges[currentChallenge];
    const options = challengeContainer.querySelectorAll(".challenge-option");
    const feedback = document.getElementById("challengeFeedback");
    const scoreLabel = document.getElementById("challengeScoreLabel");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === item.answer) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === item.answer) {
        challengeScore++;
        scoreLabel.textContent = `Score: ${challengeScore}`;
        feedback.textContent = "Benar! " + item.explanation;
    } else {
        feedback.textContent = "Belum tepat. " + item.explanation;
    }

    document.getElementById("nextChallenge").disabled = false;
}

function nextChallenge() {
    currentChallenge++;

    if (currentChallenge < challenges.length) {
        renderChallenge();
    } else {
        showChallengeResult();
    }
}

function showChallengeResult() {
    const percentage = Math.round(
        (challengeScore / challenges.length) * 100
    );

    challengeContainer.innerHTML = `
        <div class="challenge-result">
            <div class="result-icon">✦</div>
            <h3>Challenge Completed!</h3>
            <div class="result-score">${challengeScore}/${challenges.length}</div>
            <p>Nilai kamu: ${percentage}/100</p>
            <p>
                ${percentage >= 80
                    ? "Bagus! Kamu sudah memahami dasar database."
                    : "Terus belajar dan coba tantangannya lagi."}
            </p>
            <button type="button" id="retryChallenge" class="primary-btn">
                Ulangi Tantangan
            </button>
        </div>
    `;

    document.getElementById("retryChallenge").addEventListener("click", () => {
        currentChallenge = 0;
        challengeScore = 0;
        renderChallenge();
    });
}

renderChallenge();

// 9. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", event => {
    event.stopPropagation();
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("click", event => {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

console.log("DataSphere Database Case Studio berhasil dijalankan.");