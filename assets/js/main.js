(function () {
  "use strict";

  var tocTrigger = document.getElementById("mobile-toc-trigger");
  var tocPanel = document.getElementById("mobile-toc-panel");
  var topBtn = document.getElementById("floating-top-btn");
  var desktopTocLinks = Array.prototype.slice.call(
    document.querySelectorAll("#desktop-toc a")
  );
  var sections = Array.prototype.slice.call(
    document.querySelectorAll(".policy-section[id]")
  );

  /* Mobile Table of Contents Drawer */
  function setMobileTocOpen(isOpen) {
    if (!tocTrigger || !tocPanel) return;
    tocTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    tocPanel.hidden = !isOpen;
  }

  if (tocTrigger && tocPanel) {
    tocTrigger.addEventListener("click", function () {
      var expanded = tocTrigger.getAttribute("aria-expanded") === "true";
      setMobileTocOpen(!expanded);
    });

    tocPanel.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        setMobileTocOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMobileTocOpen(false);
      }
    });
  }

  /* Active Section Highlighting for Desktop Sticky TOC */
  function setActiveLink(sectionId) {
    desktopTocLinks.forEach(function (link) {
      var targetId = link.getAttribute("href").replace("#", "");
      if (targetId === sectionId) {
        link.classList.add("is-active");
      } else {
        link.classList.remove("is-active");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length && desktopTocLinks.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-18% 0px -70% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });

    setActiveLink(sections[0].id);
  }

  /* Floating Back-to-Top Button */
  if (topBtn) {
    window.addEventListener(
      "scroll",
      function () {
        topBtn.hidden = window.scrollY < 420;
      },
      { passive: true }
    );

    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
