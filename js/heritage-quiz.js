
// ==================================================
// BALI HERITAGE AR CARDS
// Heritage Quiz
// File: js/heritage-quiz.js
// ==================================================

(() => {
    "use strict";

    // ==============================================
    // QUESTION BANK
    // ==============================================

    const QUESTIONS = [

        // KERIS BALI

        {
            category: "Keris Bali",
            question: "Apa istilah untuk lekukan pada bilah keris?",
            options: [
                "Pamor",
                "Luk",
                "Rong",
                "Bokor"
            ],
            answer: 1,
            explanation:
                "Lekukan pada bilah keris disebut luk, " +
                "sedangkan pola pada permukaan bilah " +
                "dikenal sebagai pamor."
        },

        {
            category: "Keris Bali",
            question: "Apa yang dimaksud dengan pamor pada keris?",
            options: [
                "Sarung keris",
                "Gagang keris",
                "Pola pada permukaan bilah",
                "Jumlah lekukan keris"
            ],
            answer: 2,
            explanation:
                "Pamor merupakan pola pada permukaan " +
                "bilah keris yang menjadi salah satu " +
                "karakteristik benda pusaka tersebut."
        },


        // BARONG

        {
            category: "Barong",
            question: "Barong sering dikaitkan dengan simbol apa?",
            options: [
                "Perlindungan dan kekuatan kebaikan",
                "Perdagangan antarpulau",
                "Kegiatan pertanian",
                "Kekuasaan laut"
            ],
            answer: 0,
            explanation:
                "Barong merupakan figur dalam tradisi " +
                "pertunjukan Bali yang sering dikaitkan " +
                "dengan perlindungan dan kekuatan kebaikan."
        },

        {
            category: "Barong",
            question:
                "Pertunjukan Barong dan Rangda sering " +
                "dikaitkan dengan konsep apa?",
            options: [
                "Candi Bentar",
                "Kemulan",
                "Pamor",
                "Rwa Bhineda"
            ],
            answer: 3,
            explanation:
                "Rwa Bhineda merupakan konsep mengenai " +
                "keberadaan dua unsur yang berbeda " +
                "dalam kehidupan."
        },


        // TARI PENDET

        {
            category: "Tari Pendet",
            question: "Apa benda yang umumnya dibawa penari Pendet?",
            options: [
                "Keris",
                "Bokor berisi bunga",
                "Topeng Barong",
                "Payung"
            ],
            answer: 1,
            explanation:
                "Penari Pendet umumnya membawa bokor " +
                "berisi bunga sebagai bagian dari " +
                "karakteristik tari tersebut."
        },

        {
            category: "Tari Pendet",
            question:
                "Selain berakar pada kegiatan keagamaan, " +
                "Tari Pendet berkembang sebagai tari apa?",
            options: [
                "Tari peperangan",
                "Tari berburu",
                "Tari penyambutan",
                "Tari panen"
            ],
            answer: 2,
            explanation:
                "Tari Pendet memiliki akar dalam kegiatan " +
                "keagamaan dan berkembang pula sebagai " +
                "tari penyambutan."
        },


        // CANDI BENTAR

        {
            category: "Candi Bentar",
            question: "Apa karakteristik utama Candi Bentar?",
            options: [
                "Memiliki tiga ruang pada bagian atas",
                "Berbentuk menara tunggal",
                "Memiliki atap penghubung",
                "Gapura terbelah tanpa atap penghubung"
            ],
            answer: 3,
            explanation:
                "Candi Bentar merupakan gapura terbelah " +
                "yang kedua sisinya tidak dihubungkan " +
                "oleh atap pada bagian atas."
        },

        {
            category: "Candi Bentar",
            question: "Apa fungsi Candi Bentar?",
            options: [
                "Pintu masuk kompleks bangunan tradisional",
                "Tempat menyimpan keris",
                "Properti pertunjukan tari",
                "Tempat menyimpan hasil panen"
            ],
            answer: 0,
            explanation:
                "Candi Bentar digunakan sebagai pintu " +
                "masuk pada berbagai kompleks bangunan " +
                "tradisional Bali, termasuk kawasan pura."
        },


        // RONG TIGA

        {
            category: "Rong Tiga",
            question: "Berapa jumlah ruang pada bagian atas Rong Tiga?",
            options: [
                "Satu ruang",
                "Dua ruang",
                "Tiga ruang",
                "Empat ruang"
            ],
            answer: 2,
            explanation:
                "Rong Tiga memiliki tiga ruang atau rong " +
                "pada bagian atas bangunannya."
        },

        {
            category: "Rong Tiga",
            question: "Apa sebutan lain Rong Tiga dalam materi aplikasi?",
            options: [
                "Barong Ket",
                "Kemulan",
                "Candi Bentar",
                "Pamor"
            ],
            answer: 1,
            explanation:
                "Rong Tiga atau Kemulan merupakan salah " +
                "satu bentuk pelinggih yang dapat ditemukan " +
                "dalam lingkungan tempat suci keluarga di Bali."
        },


        // PATUNG SUGRIWA

        {
            category: "Patung Sugriwa",
            question: "Sugriwa merupakan tokoh dalam kisah apa?",
            options: [
                "Ramayana",
                "Calon Arang",
                "Panji",
                "Sangkuriang"
            ],
            answer: 0,
            explanation:
                "Sugriwa merupakan tokoh dalam kisah " +
                "Ramayana yang dikenal sebagai raja " +
                "bangsa wanara."
        },

        {
            category: "Patung Sugriwa",
            question: "Apa peran Sugriwa dalam kisah Ramayana?",
            options: [
                "Membangun Candi Bentar",
                "Menciptakan Tari Pendet",
                "Menjadi pembuat keris",
                "Membantu Rama menemukan dan menyelamatkan Sita"
            ],
            answer: 3,
            explanation:
                "Sugriwa membantu Rama dalam upaya " +
                "menemukan dan menyelamatkan Sita."
        }

    ];


    // ==============================================
    // QUIZ STATE
    // ==============================================

    let questions = [];
    let currentQuestion = 0;
    let selectedAnswer = null;
    let answers = [];
    let score = 0;


    // ==============================================
    // INITIALIZATION
    // ==============================================

    let quizSound = true;

    function initializeQuiz() {

        const menuButtons =
            document.querySelector(".menu-buttons");

        if (!menuButtons) {

            console.error(
                "Heritage Quiz: menu-buttons tidak ditemukan."
            );

            return;
        }

        // Create quiz button automatically

        const quizButton =
            document.createElement("button");

        quizButton.id = "heritageQuizBtn";
        quizButton.className = "secondary";
        quizButton.textContent = "Heritage Quiz";

        const collectionButton =
            document.getElementById("collectionBtn");

        if (
            collectionButton &&
            collectionButton.parentElement === menuButtons
        ) {

            collectionButton.after(quizButton);

        } else {

            menuButtons.appendChild(quizButton);

        }


        // Create quiz page

        const quizPage =
            document.createElement("section");

        quizPage.id = "heritageQuiz";
        quizPage.hidden = true;

        quizPage.innerHTML = `

            <div class="hq-container">

                <div class="hq-header">

                    <div>

                        <div class="hq-label">
                            CULTURAL KNOWLEDGE
                        </div>

                        <h2>Bali Heritage Quiz</h2>

                    </div>

                    <button id="hqSound" type="button" class="hq-secondary" aria-pressed="true">Suara Kuis: Aktif</button>

                    <button
                        id="hqClose"
                        class="hq-secondary">
                        Menu
                    </button>

                </div>

                <div id="hqContent"></div>

            </div>

        `;

        document.body.appendChild(quizPage);

        quizButton.addEventListener(
            "click",
            openQuiz
        );

        const soundButton = document.getElementById("hqSound");
        soundButton.onclick = () => {
            quizSound = HeritageAudio.toggleCues();
            soundButton.setAttribute("aria-pressed", String(quizSound));
            soundButton.textContent = quizSound ? "Suara Kuis: Aktif" : "Suara Kuis: Nonaktif";
        };

        document.getElementById("hqClose")
            .addEventListener("click", closeQuiz);

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                !quizPage.hidden
            ) {

                closeQuiz();

            }

        });

        console.log("Heritage Quiz initialized.");

    }


    // ==============================================
    // SHUFFLE QUESTIONS
    // ==============================================

    function shuffle(array) {

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [result[i], result[j]] =
                [result[j], result[i]];

        }

        return result;

    }


    // ==============================================
    // OPEN AND CLOSE QUIZ
    // ==============================================

    function openQuiz() {
        HeritageAudio.stop();

        document.getElementById(
            "heritageQuiz"
        ).hidden = false;

        showIntroduction();

    }


    function closeQuiz() {

        document.getElementById(
            "heritageQuiz"
        ).hidden = true;

    }


    function scrollToTop() {

        document.getElementById(
            "heritageQuiz"
        ).scrollTop = 0;

    }


    // ==============================================
    // INTRODUCTION
    // ==============================================

    function showIntroduction() {

        document.getElementById("hqContent")
            .innerHTML = `

            <div class="hq-intro">

                <h2 class="hq-question">
                    Seberapa jauh kamu mengenal budaya Bali?
                </h2>

                <p>
                    Uji pemahamanmu mengenai enam objek
                    budaya yang tersedia dalam aplikasi
                    Bali Heritage AR Cards.
                </p>

                <div class="hq-result-stats">

                    <div class="hq-stat">
                        <strong>12</strong>
                        Pertanyaan
                    </div>

                    <div class="hq-stat">
                        <strong>100</strong>
                        Skor Maksimum
                    </div>

                </div>

                <h3>Materi Kuis</h3>

                <ul>
                    <li>Keris Bali</li>
                    <li>Barong</li>
                    <li>Tari Pendet</li>
                    <li>Candi Bentar</li>
                    <li>Rong Tiga</li>
                    <li>Patung Sugriwa</li>
                </ul>

                <h3>Petunjuk Pengerjaan</h3>

                <ol>
                    <li>Pilih satu jawaban yang tepat.</li>
                    <li>Baca pembahasan setelah menjawab.</li>
                    <li>Lanjutkan ke pertanyaan berikutnya.</li>
                    <li>Lihat skor setelah seluruh soal selesai.</li>
                </ol>

                <p>
                    Seluruh pertanyaan disusun berdasarkan
                    materi edukasi objek budaya dalam aplikasi.
                </p>

            </div>

            <div class="hq-actions">

                <button
                    id="hqStart"
                    class="hq-primary">
                    Mulai Kuis
                </button>

                <button
                    id="hqBack"
                    class="hq-secondary">
                    Kembali
                </button>

            </div>

        `;

        document.getElementById("hqStart")
            .addEventListener("click", startQuiz);

        document.getElementById("hqBack")
            .addEventListener("click", closeQuiz);

        scrollToTop();

    }


    // ==============================================
    // START QUIZ
    // ==============================================

    function startQuiz() {

        questions = shuffle(QUESTIONS);

        currentQuestion = 0;
        selectedAnswer = null;
        answers = [];
        score = 0;

        renderQuestion();

    }


    // ==============================================
    // RENDER QUESTION
    // ==============================================

    function renderQuestion() {

        selectedAnswer = null;

        const question = questions[currentQuestion];

        const progress =
            currentQuestion / questions.length * 100;

        const optionsHTML = question.options.map(
            (option, index) => `

                <button
                    class="hq-option"
                    data-answer="${index}">

                    <strong>
                        ${String.fromCharCode(65 + index)}.
                    </strong>

                    ${option}

                </button>

            `
        ).join("");

        document.getElementById("hqContent")
            .innerHTML = `

            <div class="hq-progress">

                <div
                    id="hqProgressFill"
                    class="hq-progress-fill"
                    style="width:${progress}%">
                </div>

            </div>

            <div class="hq-label">

                PERTANYAAN
                ${currentQuestion + 1}
                /
                ${questions.length}

            </div>

            <p style="color:#65735c;font-size:13px">
                Topik: ${question.category}
            </p>

            <h3 class="hq-question">
                ${question.question}
            </h3>

            <div class="hq-options">
                ${optionsHTML}
            </div>

            <div
                id="hqFeedback"
                class="hq-feedback"
                hidden>
            </div>

            <div class="hq-actions">

                <button
                    id="hqNext"
                    class="hq-primary"
                    disabled>

                    ${
                        currentQuestion === questions.length - 1
                        ? "Lihat Hasil"
                        : "Pertanyaan Berikutnya"
                    }

                </button>

            </div>

        `;

        document.querySelectorAll(
            "#heritageQuiz .hq-option"
        ).forEach(button => {

            button.addEventListener("click", () => {

                selectAnswer(
                    Number(button.dataset.answer)
                );

            });

        });

        document.getElementById("hqNext")
            .addEventListener("click", nextQuestion);

        scrollToTop();

    }


    // ==============================================
    // ANSWER EVALUATION
    // ==============================================

    function selectAnswer(index) {

        // Prevent repeated answers

        if (selectedAnswer !== null) return;

        selectedAnswer = index;

        const question = questions[currentQuestion];

        const correct =
            index === question.answer;

        HeritageAudio.cue(correct ? "correct" : "wrong");

        if (correct) {

            score++;

        }

        answers.push({
            question: question,
            selected: index,
            correct: correct
        });


        // Highlight correct and incorrect answers

        document.querySelectorAll(
            "#heritageQuiz .hq-option"
        ).forEach((button, i) => {

            button.disabled = true;

            if (i === question.answer) {

                button.classList.add("correct");

            } else if (i === index) {

                button.classList.add("wrong");

            }

        });


        // Show explanation

        const feedback =
            document.getElementById("hqFeedback");

        feedback.hidden = false;

        feedback.style.borderLeftColor =
            correct ? "#56825c" : "#b56b56";

        feedback.innerHTML = `

            <strong>

                ${
                    correct
                    ? "Jawaban Benar!"
                    : "Jawaban Kurang Tepat"
                }

            </strong>

            <p style="margin-bottom:0">
                ${question.explanation}
            </p>

        `;


        // Update progress

        document.getElementById(
            "hqProgressFill"
        ).style.width =

            ((currentQuestion + 1) /
                questions.length * 100) + "%";


        document.getElementById(
            "hqNext"
        ).disabled = false;

    }


    // ==============================================
    // NEXT QUESTION
    // ==============================================

    function nextQuestion() {

        if (selectedAnswer === null) return;

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            renderQuestion();

        } else {

            showResults();

        }

    }


    // ==============================================
    // FINAL RESULTS
    // ==============================================

    function showResults() {
        HeritageAudio.cue("finish");

        const total = questions.length;

        const finalScore = Math.round(
            score / total * 100
        );

        let message;

        if (finalScore >= 90) {

            message =
                "Sangat baik! Pemahamanmu mengenai " +
                "objek budaya Bali sangat baik.";

        } else if (finalScore >= 75) {

            message =
                "Bagus! Kamu sudah memahami " +
                "sebagian besar materi.";

        } else if (finalScore >= 50) {

            message =
                "Cukup baik. Pelajari kembali " +
                "beberapa objek budaya.";

        } else {

            message =
                "Ayo pelajari kembali koleksi budaya " +
                "dan coba kuis sekali lagi.";

        }


        // Answer review

        const reviewHTML = answers.map(
            (item, index) => `

                <div class="hq-review-item">

                    <div class="hq-label">
                        ${item.question.category}
                    </div>

                    <strong>
                        ${index + 1}.
                        ${item.question.question}
                    </strong>

                    <p style="color:${
                        item.correct
                        ? "#56825c"
                        : "#b56b56"
                    }">

                        Jawaban kamu:
                        ${item.question.options[item.selected]}

                        ${
                            item.correct
                            ? "(Benar)"
                            : "(Salah)"
                        }

                    </p>

                    ${
                        !item.correct
                        ? `
                            <p>
                                <strong>Jawaban benar:</strong>
                                ${
                                    item.question.options[
                                        item.question.answer
                                    ]
                                }
                            </p>
                          `
                        : ""
                    }

                    <p>
                        ${item.question.explanation}
                    </p>

                </div>

            `
        ).join("");


        document.getElementById("hqContent")
            .innerHTML = `

            <div class="hq-result">

                <div class="hq-label">
                    QUIZ COMPLETED
                </div>

                <h2>Kuis Selesai!</h2>

                <div class="hq-score">
                    ${finalScore}
                </div>

                <p>Skor dari 100</p>

                <p>${message}</p>

                <div class="hq-result-stats">

                    <div class="hq-stat">

                        <strong style="color:#56825c">
                            ${score}
                        </strong>

                        Jawaban Benar

                    </div>

                    <div class="hq-stat">

                        <strong style="color:#b56b56">
                            ${total - score}
                        </strong>

                        Jawaban Salah

                    </div>

                </div>

            </div>

            <div class="hq-actions">

                <button
                    id="hqRetry"
                    class="hq-primary">
                    Ulangi Kuis
                </button>

                <button
                    id="hqFinish"
                    class="hq-secondary">
                    Main Menu
                </button>

            </div>

            <div class="hq-review">

                <h3>Pembahasan Jawaban</h3>

                ${reviewHTML}

            </div>

        `;

        document.getElementById("hqRetry")
            .addEventListener("click", startQuiz);

        document.getElementById("hqFinish")
            .addEventListener("click", closeQuiz);

        scrollToTop();

    }


    // ==============================================
    // RUN QUIZ MODULE
    // ==============================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeQuiz
        );

    } else {

        initializeQuiz();

    }

})();