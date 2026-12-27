"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const pages = [...document.querySelectorAll(".page")];
  const music = document.getElementById("bgMusic");
  const enterButton = document.getElementById("enterBtn");

  function showPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage || !targetPage.classList.contains("page")) {
      console.warn(`صفحہ نہیں ملا: ${pageId}`);
      return;
    }

    pages.forEach((page) => {
      page.hidden = page !== targetPage;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // data-open والے بٹن متعلقہ صفحہ کھولیں گے
  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      showPage(button.dataset.open);
    });
  });

  // میوزیم کے ہر بٹن پر کلک کرنے سے متعلقہ یاد کھلے یا بند ہو
  document.querySelectorAll(".memory-reveal").forEach((button) => {
    button.addEventListener("click", () => {
      const contentId = button.getAttribute("aria-controls");
      const content = contentId
        ? document.getElementById(contentId)
        : null;

      if (!content) {
        console.warn("میوزیم کی یاد کا مواد نہیں ملا۔");
        return;
      }

      const isOpening = button.getAttribute("aria-expanded") !== "true";

      button.setAttribute("aria-expanded", String(isOpening));
      content.hidden = !isOpening;
    });
  });

  // انٹر بٹن گیلری کھولے اور میوزک چلانے کی کوشش کرے
  if (enterButton) {
    enterButton.addEventListener("click", async () => {
      showPage("gallery");

      if (music) {
        try {
          await music.play();
        } catch (error) {
          console.warn("میوزک شروع نہیں ہو سکا۔", error);
        }
      }
    });
  }
});