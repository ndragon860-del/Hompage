const languageControls = [...document.querySelectorAll("[data-language]")];
const bilingual = [...document.querySelectorAll("[data-en]")].map((element) => ({
  element,
  ko: element.textContent,
  en: element.dataset.en,
}));
const bilingualLabels = [...document.querySelectorAll("[data-en-label]")].map((element) => ({
  element,
  ko: element.getAttribute("aria-label"),
  en: element.dataset.enLabel,
}));
const metadata = {
  ko: {
    title: "김남용 | 연구에서 시장으로",
    description: "부산대학교기술지주 김남용의 개인 웹사이트. 대학 기술창업, 딥테크 초기투자, 글로벌 파트너십.",
    copied: "미팅 질문을 복사했습니다.",
    select: "선택한 질문을 복사해 주세요.",
  },
  en: {
    title: "Namyong Kim | From university research to market",
    description: "Namyong Kim at PNU Tech Holdings. University venture building, early-stage deep-tech investment, and global partnerships.",
    copied: "Meeting questions copied.",
    select: "Copy the selected questions.",
  },
};

const notesTabs = [...document.querySelectorAll(".note-tabs [role='tab']")];
const copyStatus = document.querySelector("#copy-status");
const copyFallback = document.querySelector("#copy-fallback");
let activeTab = notesTabs[0];

function clearCopyFeedback() {
  copyStatus.textContent = "";
  copyFallback.hidden = true;
}

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = metadata[language].title;
  document.querySelector("meta[name='description']").content = metadata[language].description;
  bilingual.forEach(({ element, ...copy }) => { element.textContent = copy[language]; });
  bilingualLabels.forEach(({ element, ...copy }) => { element.setAttribute("aria-label", copy[language]); });
  languageControls.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  clearCopyFeedback();
}

const hostWindow = window.parent;
const address = new URL(hostWindow.location.href);
setLanguage(address.searchParams.get("lang") === "en" ? "en" : "ko");
languageControls.forEach((control) => {
  control.addEventListener("click", () => {
    const language = control.dataset.language;
    setLanguage(language);
    const page = new URL(hostWindow.location.href);
    if (language === "en") {
      page.searchParams.set("lang", "en");
    } else {
      page.searchParams.delete("lang");
    }
    hostWindow.history.replaceState(hostWindow.history.state, "", page);
  });
});


if (hostWindow !== window) {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    });
  });
}

function activateTab(nextTab) {
  activeTab = nextTab;
  notesTabs.forEach((tab) => {
    const selected = tab === nextTab;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  });
  clearCopyFeedback();
}

notesTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    const lastIndex = notesTabs.length - 1;
    const destinations = {
      ArrowRight: (index + 1) % notesTabs.length,
      ArrowDown: (index + 1) % notesTabs.length,
      ArrowLeft: (index + lastIndex) % notesTabs.length,
      ArrowUp: (index + lastIndex) % notesTabs.length,
      Home: 0,
      End: lastIndex,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const nextTab = notesTabs[destinations[event.key]];
    activateTab(nextTab);
    nextTab.focus();
  });
});

document.querySelector("#copy-questions").addEventListener("click", async () => {
  const language = document.documentElement.lang;
  const sourceTab = activeTab;
  const panel = document.getElementById(sourceTab.getAttribute("aria-controls"));
  const questions = [...panel.querySelectorAll("li")].map((item, index) => (index + 1) + ". " + item.textContent);
  const content = [panel.querySelector("h3").textContent, "", ...questions].join("\n");

  try {
    await navigator.clipboard.writeText(content);
    if (activeTab === sourceTab && document.documentElement.lang === language) {
      copyFallback.hidden = true;
      copyStatus.textContent = metadata[language].copied;
    }
  } catch {
    if (activeTab !== sourceTab || document.documentElement.lang !== language) return;
    copyFallback.value = content;
    copyFallback.hidden = false;
    copyFallback.focus();
    copyFallback.select();
    copyStatus.textContent = metadata[language].select;
  }
});
