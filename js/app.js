/* ==========================================================================
   BelajarPas — Logika Aplikasi (tanpa login, database, atau penyimpanan)
   Membutuhkan js/data.js yang dimuat terlebih dahulu.
   ========================================================================== */

(function () {
  "use strict";

  const { STYLE_META, QUESTIONS, STYLE_ORDER, OPTION_LETTERS } =
    window.BelajarPasData;

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* 1. State di Memori (hilang saat halaman ditutup/di-refresh)
     ------------------------------------------------------------------------ */
  const state = {
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    shuffledOrders: [],
    userName: "",
    userEmail: ""
  };

  /* 2. Referensi Elemen DOM
     ------------------------------------------------------------------------ */
  const views = {
    landing: document.getElementById("view-landing"),
    quiz: document.getElementById("view-quiz"),
    form: document.getElementById("view-form"),
    result: document.getElementById("view-result")
  };

  const brandHomeBtn = document.getElementById("brand-home-btn");
  const startButtons = document.querySelectorAll(".js-start-quiz");

  const quizProgressText = document.getElementById("quiz-progress-text");
  const quizProgressPercent = document.getElementById("quiz-progress-percent");
  const quizProgressBar = document.getElementById("quiz-progress-bar");
  const quizQuestion = document.getElementById("quiz-question");
  const quizOptions = document.getElementById("quiz-options");
  const quizHint = document.getElementById("quiz-hint");
  const quizBackBtn = document.getElementById("quiz-back-btn");
  const quizNextBtn = document.getElementById("quiz-next-btn");
  const quizNextLabel = document.getElementById("quiz-next-label");

  const userForm = document.getElementById("user-form");
  const formTitle = document.getElementById("form-title");
  const inputName = document.getElementById("input-name");
  const inputEmail = document.getElementById("input-email");
  const nameFeedback = document.getElementById("name-feedback");
  const emailFeedback = document.getElementById("email-feedback");
  const formBackBtn = document.getElementById("form-back-btn");

  const resultHero = document.getElementById("result-hero");
  const resultBadge = document.getElementById("result-badge");
  const resultGreeting = document.getElementById("result-greeting");
  const resultDominantTitle = document.getElementById("result-dominant-title");
  const resultSummary = document.getElementById("result-summary");
  const resultScores = document.getElementById("result-scores");
  const resultTipsHeading = document.getElementById("result-tips-heading");
  const resultTipsContainer = document.getElementById("result-tips-container");
  const restartQuizBtn = document.getElementById("restart-quiz-btn");
  const backHomeBtn = document.getElementById("back-home-btn");

  /* 3. Fungsi Utilitas
     ------------------------------------------------------------------------ */
  function shuffleIndices(length) {
    const arr = Array.from({ length }, (_, idx) => idx);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  function resetSession() {
    state.currentIndex = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.shuffledOrders = QUESTIONS.map((q) => shuffleIndices(q.options.length));
    state.userName = "";
    state.userEmail = "";

    userForm.reset();
    inputName.classList.remove("is-invalid");
    inputEmail.classList.remove("is-invalid");
  }

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function showView(viewKey, focusEl) {
    Object.keys(views).forEach((key) => {
      const el = views[key];
      if (key === viewKey) {
        el.classList.remove("d-none", "bp-view-enter");
        void el.offsetWidth; // trigger ulang animasi masuk
        el.classList.add("bp-view-enter");
      } else {
        el.classList.add("d-none");
        el.classList.remove("bp-view-enter");
      }
    });

    scrollToTop();

    if (focusEl) {
      setTimeout(() => {
        focusEl.focus({ preventScroll: true });
      }, 60);
    }
  }

  function formatJoinIndonesian(labels) {
    if (labels.length <= 1) return labels[0] || "";
    if (labels.length === 2) return labels[0] + " & " + labels[1];
    return labels.slice(0, -1).join(", ") + " & " + labels[labels.length - 1];
  }

  /* 4. Render Layar Kuis
     ------------------------------------------------------------------------ */
  function renderQuestion(shouldFocus) {
    const total = QUESTIONS.length;
    const index = state.currentIndex;
    const question = QUESTIONS[index];
    const order = state.shuffledOrders[index];
    const selectedStyle = state.answers[index];

    const stepNum = index + 1;
    const pct = Math.round((stepNum / total) * 100);

    quizProgressText.textContent = stepNum + " dari " + total;
    quizProgressPercent.textContent = pct + "%";
    quizProgressBar.style.width = (stepNum / total) * 100 + "%";
    quizProgressBar.setAttribute("aria-valuenow", String(stepNum));

    quizQuestion.textContent = question.text;
    quizOptions.innerHTML = "";

    order.forEach((originalIdx, displayIdx) => {
      const option = question.options[originalIdx];
      const isSelected = selectedStyle === option.style;
      const inputId = "q" + index + "-opt" + displayIdx;

      const label = document.createElement("label");
      label.className = "bp-option" + (isSelected ? " is-selected" : "");
      label.setAttribute("for", inputId);

      const input = document.createElement("input");
      input.type = "radio";
      input.className = "bp-option-input";
      input.name = "quiz-question-" + index;
      input.id = inputId;
      input.value = option.style;
      input.checked = isSelected;

      input.addEventListener("change", () => {
        state.answers[index] = option.style;
        updateOptionStyles();
        updateQuizNextState();
      });

      const badge = document.createElement("span");
      badge.className = "bp-option-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = OPTION_LETTERS[displayIdx];

      const textSpan = document.createElement("span");
      textSpan.className = "bp-option-text";
      textSpan.textContent = option.text;

      label.appendChild(input);
      label.appendChild(badge);
      label.appendChild(textSpan);
      quizOptions.appendChild(label);
    });

    quizBackBtn.setAttribute(
      "aria-label",
      index === 0 ? "Kembali ke beranda" : "Kembali ke pertanyaan sebelumnya"
    );
    quizNextLabel.textContent =
      index === total - 1 ? "Lanjut ke Formulir" : "Lanjut";

    updateQuizNextState();

    if (shouldFocus) {
      setTimeout(() => {
        quizQuestion.focus({ preventScroll: true });
      }, 60);
    }
  }

  function updateOptionStyles() {
    const selectedStyle = state.answers[state.currentIndex];
    const labels = quizOptions.querySelectorAll(".bp-option");
    labels.forEach((label) => {
      const input = label.querySelector("input");
      label.classList.toggle("is-selected", input.value === selectedStyle);
    });
  }

  function updateQuizNextState() {
    const hasAnswer = state.answers[state.currentIndex] !== null;
    quizNextBtn.disabled = !hasAnswer;
    quizHint.textContent = hasAnswer
      ? "Jawaban terpilih. Tekan tombol lanjut atau kembali jika ingin mengubah."
      : "Pilih salah satu jawaban dulu untuk melanjutkan.";
  }

  /* 5. Validasi Formulir Nama & Email
     ------------------------------------------------------------------------ */
  function validateName() {
    const trimmed = inputName.value.trim();
    if (trimmed.length === 0) {
      inputName.classList.add("is-invalid");
      nameFeedback.textContent = "Nama wajib diisi dulu, ya.";
      return false;
    }
    inputName.classList.remove("is-invalid");
    return true;
  }

  function validateEmail() {
    const trimmed = inputEmail.value.trim();
    if (trimmed.length === 0) {
      inputEmail.classList.add("is-invalid");
      emailFeedback.textContent = "Email wajib diisi dulu, ya.";
      return false;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      inputEmail.classList.add("is-invalid");
      emailFeedback.textContent =
        "Format email belum valid. Contoh: nama@email.com";
      return false;
    }
    inputEmail.classList.remove("is-invalid");
    return true;
  }

  /* 6. Hitung Skor & Render Halaman Hasil
     ------------------------------------------------------------------------ */
  function computeScores() {
    const scores = { visual: 0, auditori: 0, kinestetik: 0 };
    state.answers.forEach((style) => {
      if (style && Object.prototype.hasOwnProperty.call(scores, style)) {
        scores[style] += 1;
      }
    });
    return scores;
  }

  function buildTipCard(meta, headingText) {
    const card = document.createElement("div");
    card.className = "bp-tip-card " + meta.tipCardClass;

    if (headingText) {
      const heading = document.createElement("div");
      heading.className = "d-flex align-items-center gap-2 mb-3";

      const chip = document.createElement("span");
      chip.className = "bp-style-chip " + meta.chipClass;
      chip.textContent = headingText;

      heading.appendChild(chip);
      card.appendChild(heading);
    }

    const list = document.createElement("ul");
    list.className = "bp-tip-list";

    meta.tips.forEach((tipText, idx) => {
      const li = document.createElement("li");
      li.className = "bp-tip-item";

      const dot = document.createElement("span");
      dot.className = "bp-tip-dot";
      dot.style.backgroundColor = meta.dotBg;
      dot.style.color = meta.dotColor;
      dot.setAttribute("aria-hidden", "true");
      dot.textContent = String(idx + 1);

      const span = document.createElement("span");
      span.textContent = tipText;

      li.appendChild(dot);
      li.appendChild(span);
      list.appendChild(li);
    });

    card.appendChild(list);
    return card;
  }

  function renderScores(scores, maxScore, isTie, total) {
    resultScores.innerHTML = "";

    STYLE_ORDER.forEach((key) => {
      const meta = STYLE_META[key];
      const score = scores[key];
      const pct = Math.round((score / total) * 100);
      const isTop = score === maxScore;

      const wrapper = document.createElement("div");

      const topRow = document.createElement("div");
      topRow.className =
        "d-flex align-items-center justify-content-between gap-2 mb-1";

      const leftGroup = document.createElement("div");
      leftGroup.className = "d-flex align-items-center gap-2";

      const nameEl = document.createElement("span");
      nameEl.className = "fw-bold";
      nameEl.textContent = meta.label;
      leftGroup.appendChild(nameEl);

      if (isTop) {
        const tag = document.createElement("span");
        tag.className = "bp-style-chip bp-style-chip--sm " + meta.chipClass;
        tag.textContent = isTie ? "Seri tertinggi" : "Tertinggi";
        leftGroup.appendChild(tag);
      }

      const scoreText = document.createElement("span");
      scoreText.className = "small fw-semibold bp-muted";
      scoreText.textContent = score + " dari " + total + " (" + pct + "%)";

      topRow.appendChild(leftGroup);
      topRow.appendChild(scoreText);

      const track = document.createElement("div");
      track.className = "progress bp-score-bar-track";

      const bar = document.createElement("div");
      bar.className = "progress-bar " + meta.barClass;
      bar.setAttribute("role", "progressbar");
      bar.style.width = (score / total) * 100 + "%";
      bar.setAttribute(
        "aria-label",
        "Skor " + meta.label + " " + score + " dari " + total
      );
      bar.setAttribute("aria-valuenow", String(score));
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", String(total));

      track.appendChild(bar);
      wrapper.appendChild(topRow);
      wrapper.appendChild(track);
      resultScores.appendChild(wrapper);
    });
  }

  function renderResult() {
    const scores = computeScores();
    const total = QUESTIONS.length;
    const maxScore = Math.max(scores.visual, scores.auditori, scores.kinestetik);
    const topStyles = STYLE_ORDER.filter((key) => scores[key] === maxScore);
    const isTie = topStyles.length > 1;

    // Sapaan aman dari XSS memakai textContent
    resultGreeting.textContent =
      "Halo, " + state.userName + "! Ini gambaran gaya belajarmu";

    resultHero.className = "bp-result-hero mb-4";

    if (isTie) {
      const topLabels = topStyles.map((key) => STYLE_META[key].label);
      resultHero.classList.add("bp-result-hero--mixed");
      resultBadge.className = "bp-style-chip bp-chip-mixed";
      resultBadge.textContent = "Gaya Campuran";
      resultDominantTitle.textContent = formatJoinIndonesian(topLabels);
      resultSummary.textContent =
        "Skor tertinggimu seri pada " +
        formatJoinIndonesian(topLabels) +
        " (" +
        maxScore +
        " dari " +
        total +
        " pertanyaan masing-masing). Itu hal yang wajar—berarti kamu punya fleksibilitas memakai lebih dari satu cara belajar tergantung jenis materinya.";
    } else {
      const meta = STYLE_META[topStyles[0]];
      resultHero.classList.add(meta.heroClass);
      resultBadge.className = "bp-style-chip " + meta.chipClass;
      resultBadge.textContent = "Gaya Belajar Dominan";
      resultDominantTitle.textContent = meta.label;
      resultSummary.textContent = meta.summary;
    }

    renderScores(scores, maxScore, isTie, total);

    resultTipsContainer.innerHTML = "";
    if (isTie) {
      resultTipsHeading.textContent = "Tips praktis untuk gaya campuranmu";
      topStyles.forEach((key) => {
        const meta = STYLE_META[key];
        resultTipsContainer.appendChild(
          buildTipCard(meta, "Tips " + meta.label)
        );
      });
    } else {
      const meta = STYLE_META[topStyles[0]];
      resultTipsHeading.textContent = "3 tips praktis buat kamu";
      resultTipsContainer.appendChild(buildTipCard(meta, null));
    }
  }

  /* 7. Event Listeners
     ------------------------------------------------------------------------ */
  function startQuiz() {
    resetSession();
    renderQuestion(false);
    showView("quiz", quizQuestion);
  }

  startButtons.forEach((btn) => {
    btn.addEventListener("click", startQuiz);
  });

  brandHomeBtn.addEventListener("click", () => {
    showView("landing", null);
  });

  quizBackBtn.addEventListener("click", () => {
    if (state.currentIndex === 0) {
      showView("landing", null);
    } else {
      state.currentIndex -= 1;
      renderQuestion(true);
      scrollToTop();
    }
  });

  quizNextBtn.addEventListener("click", () => {
    if (state.answers[state.currentIndex] === null) {
      updateQuizNextState();
      return;
    }

    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion(true);
      scrollToTop();
    } else {
      showView("form", formTitle);
    }
  });

  formBackBtn.addEventListener("click", () => {
    state.currentIndex = QUESTIONS.length - 1;
    renderQuestion(false);
    showView("quiz", quizQuestion);
  });

  inputName.addEventListener("input", () => {
    if (inputName.classList.contains("is-invalid")) {
      validateName();
    }
  });

  inputEmail.addEventListener("input", () => {
    if (inputEmail.classList.contains("is-invalid")) {
      validateEmail();
    }
  });

  userForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();

    if (!isNameValid) {
      inputName.focus();
      return;
    }
    if (!isEmailValid) {
      inputEmail.focus();
      return;
    }

    state.userName = inputName.value.trim();
    state.userEmail = inputEmail.value.trim();

    renderResult();
    showView("result", resultGreeting);
  });

  restartQuizBtn.addEventListener("click", startQuiz);

  backHomeBtn.addEventListener("click", () => {
    resetSession();
    showView("landing", null);
  });
})();
