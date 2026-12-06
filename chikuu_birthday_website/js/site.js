(() => {
  const isWelcomePage = document.querySelector("#startButton") !== null;
  const hasStartedJourney = new URLSearchParams(window.location.search).get("journey") === "started";
  if (!isWelcomePage && !hasStartedJourney) {
    window.location.replace(new URL("index.html", window.location.href).href);
    return;
  }

  const audio = document.querySelector("#backgroundMusic, .page-audio");
  const pageContent = document.createElement("div");
  pageContent.id = "page-content";
  document.body.insertBefore(pageContent, document.body.firstChild);

  Array.from(document.body.childNodes).forEach((node) => {
    if (node !== pageContent && node !== audio) pageContent.appendChild(node);
  });

  if (audio) {
    audio.id = "persistentMusicPlayer";
    audio.hidden = true;
    document.body.appendChild(audio);
  }

  const heartSnow = document.createElement("div");
  heartSnow.className = "heart-snow";
  heartSnow.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 16; index += 1) {
    const heart = document.createElement("span");
    heart.className = "snow-heart";
    heart.textContent = index % 4 === 0 ? "♡" : "♥";
    heart.style.setProperty("--heart-left", `${Math.random() * 100}%`);
    heart.style.setProperty("--heart-size", `${12 + Math.random() * 18}px`);
    heart.style.setProperty("--heart-opacity", `${0.3 + Math.random() * 0.5}`);
    heart.style.setProperty("--fall-duration", `${8 + Math.random() * 9}s`);
    heart.style.setProperty("--fall-delay", `${-Math.random() * 16}s`);
    heart.style.setProperty("--heart-sway", `${Math.round(Math.random() * 100 - 50)}px`);
    heartSnow.appendChild(heart);
  }
  document.body.appendChild(heartSnow);

  const pointerFollowers = [
    { className: "pointer-follow neon-heart", symbol: "♥", offsetX: 12, offsetY: 10 },
    { className: "pointer-follow lily-follow lily-follow-one", symbol: "✿", offsetX: -26, offsetY: 24 },
    { className: "pointer-follow lily-follow lily-follow-two", symbol: "❀", offsetX: 28, offsetY: -24 }
  ].map(({ className, symbol, offsetX, offsetY }) => {
    const element = document.createElement("span");
    element.className = className;
    element.textContent = symbol;
    element.setAttribute("aria-hidden", "true");
    document.body.appendChild(element);
    return { element, offsetX, offsetY };
  });

  let latestPointerEvent;
  let pointerFrame = 0;
  const moveFollowers = (event) => {
    latestPointerEvent = event;
    if (pointerFrame) return;

    pointerFrame = window.requestAnimationFrame(() => {
      pointerFrame = 0;
      pointerFollowers.forEach(({ element, offsetX, offsetY }) => {
        element.style.left = `${latestPointerEvent.clientX + offsetX}px`;
        element.style.top = `${latestPointerEvent.clientY + offsetY}px`;
        element.classList.add("is-visible");
      });
    });
  };

  window.addEventListener("pointermove", moveFollowers);
  window.addEventListener("pointerdown", moveFollowers);
  document.documentElement.addEventListener("pointerleave", () => {
    pointerFollowers.forEach(({ element }) => element.classList.remove("is-visible"));
  });

  let messageTimers = [];
  let musicEnabled = new URLSearchParams(window.location.search).get("music") === "on";

  const updateMusicButton = () => {
    const button = document.querySelector(".music-control");
    if (!button) return;
    if (audio.paused) button.textContent = musicEnabled ? "♫ Tap to play" : "♫ Play music";
    else button.textContent = "♫ Music on";
  };

  const startMusic = () => {
    if (!audio) {
      updateMusicButton();
      return Promise.resolve();
    }

    return audio.play().then(() => {
      musicEnabled = true;
      updateMusicButton();
    });
  };

  const initializePageContent = () => {
    messageTimers.forEach(window.clearTimeout);
    messageTimers = [];

    pageContent.querySelectorAll(".type-message").forEach((element) => {
      const message = element.dataset.message || "";
      let index = 0;
      element.textContent = "";
      const typeNext = () => {
        if (index < message.length) {
          element.textContent += message.charAt(index++);
          messageTimers.push(window.setTimeout(typeNext, 42));
        }
      };
      typeNext();
    });

    pageContent.querySelectorAll(".photo-card[data-quote]").forEach((card, index) => {
      const image = card.querySelector("img");
      const frame = card.querySelector(".heart-frame");
      if (!frame || frame.querySelector(".photo-reveal-trigger")) return;

      const button = document.createElement("button");
      button.className = "photo-reveal-trigger";
      button.type = "button";
      button.setAttribute("aria-label", `Reveal birthday message for ${image ? image.alt : `photo ${index + 1}`}`);
      button.setAttribute("aria-expanded", "false");

      const message = document.createElement("p");
      message.className = "photo-message";
      message.id = `photo-message-${index + 1}`;
      message.textContent = card.dataset.quote || "";
      message.hidden = true;
      button.setAttribute("aria-controls", message.id);

      button.addEventListener("click", () => {
        const isExpanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isExpanded));
        message.hidden = isExpanded;
      });

      frame.appendChild(button);
      card.appendChild(message);
    });

    const loveRevealButton = pageContent.querySelector("#loveRevealButton");
    const loveMessage = pageContent.querySelector("#loveMessage");
    if (loveRevealButton && loveMessage) {
      loveRevealButton.addEventListener("click", () => {
        loveMessage.hidden = false;
        loveRevealButton.setAttribute("aria-expanded", "true");
        loveRevealButton.setAttribute("aria-label", "Love message revealed");
      });
    }

    pageContent.querySelectorAll(".heart-frame img").forEach((img) => {
      img.addEventListener("error", () => {
        img.style.display = "none";
        const fallback = document.createElement("div");
        fallback.className = "photo-fallback";
        fallback.textContent = "Add your photo here 💗";
        Object.assign(fallback.style, {
          position: "absolute", inset: "0", display: "grid", placeItems: "center",
          padding: "18px", textAlign: "center", color: "#a6537a", fontWeight: "700"
        });
        img.parentElement.appendChild(fallback);
      }, { once: true });
    });

    if (document.body.hasAttribute("data-quiz-question") && window.initializeQuizPage) {
      window.initializeQuizPage();
    }
  };

  const setBodyAttributes = (sourceBody) => {
    Array.from(document.body.attributes).forEach((attribute) => {
      document.body.removeAttribute(attribute.name);
    });
    Array.from(sourceBody.attributes).forEach((attribute) => {
      document.body.setAttribute(attribute.name, attribute.value);
    });
  };

  const renderPage = async (url, addHistoryEntry) => {
    const response = await fetch(url.href);
    if (!response.ok) throw new Error(`Page request failed with status ${response.status}`);

    const html = await response.text();
    const nextDocument = new DOMParser().parseFromString(html, "text/html");
    if (!nextDocument.body || !nextDocument.body.querySelector("main")) {
      throw new Error("The requested page is missing its main content.");
    }

    const nextContent = Array.from(nextDocument.body.childNodes)
      .filter((node) => !(node.nodeType === Node.ELEMENT_NODE && node.matches("audio")))
      .map((node) => document.importNode(node, true));

    pageContent.replaceChildren(...nextContent);
    document.title = nextDocument.title;
    setBodyAttributes(nextDocument.body);

    if (addHistoryEntry) window.history.pushState({}, "", url.href);
    initializePageContent();
    window.scrollTo(0, 0);
  };

  const navigateToPage = (destination, restartMusic = false) => {
    const nextUrl = new URL(destination, window.location.href);
    if (restartMusic) {
      musicEnabled = true;
      if (audio) {
        const resetPlayback = () => {
          audio.currentTime = 0;
        };
        if (audio.readyState >= 1) resetPlayback();
        else audio.addEventListener("loadedmetadata", resetPlayback, { once: true });
        startMusic().catch((error) => {
          console.error("Could not restart the birthday music.", error);
          updateMusicButton();
        });
      }
    }
    if (audio) {
      nextUrl.searchParams.set("musicTime", restartMusic ? "0" : String(audio.currentTime));
      nextUrl.searchParams.set("music", musicEnabled ? "on" : "off");
    }
    nextUrl.searchParams.set("journey", "started");

    if (window.location.protocol === "file:" || nextUrl.origin !== window.location.origin) {
      window.location.href = nextUrl.href;
      return;
    }

    renderPage(nextUrl, true).catch((error) => {
      console.error("Could not load the next page without restarting the music.", error);
      window.location.href = nextUrl.href;
    });
  };

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;

    const startButton = target.closest("#startButton");
    if (startButton) {
      event.preventDefault();
      musicEnabled = true;
      startMusic().catch((error) => {
        console.error("Could not start the birthday music.", error);
        updateMusicButton();
      });
      navigateToPage("quiz-1.html");
      return;
    }

    const link = target.closest('a[href$=".html"]');
    if (!link) return;
    if (link.getAttribute("aria-disabled") === "true") {
      event.preventDefault();
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin) return;
    event.preventDefault();
    navigateToPage(link.href, link.matches('.final-card a[href="index.html"]'));
  });

  if (audio) {
    const initialTime = Number(new URLSearchParams(window.location.search).get("musicTime"));
    const restoreInitialPosition = () => {
      if (Number.isFinite(initialTime) && initialTime >= 0 && initialTime < audio.duration) {
        audio.currentTime = initialTime;
      }
    };

    audio.volume = 1;
    audio.addEventListener("play", updateMusicButton);
    audio.addEventListener("loadedmetadata", restoreInitialPosition, { once: true });
    if (musicEnabled || document.querySelector("#startButton")) {
      startMusic().catch(updateMusicButton);
    }

    const musicButton = document.createElement("button");
    musicButton.className = "music-control";
    musicButton.type = "button";
    musicButton.textContent = audio.paused ? "♫ Play music" : "♫ Music on";
    musicButton.addEventListener("click", () => {
      musicEnabled = true;
      startMusic().catch((error) => {
        console.error("Could not start the birthday music.", error);
        musicButton.textContent = "♫ Tap to play";
      });
    });
    document.body.appendChild(musicButton);
  }

  window.addEventListener("popstate", () => {
    if (window.location.protocol === "file:") return;
    renderPage(new URL(window.location.href), false).catch((error) => {
      console.error("Could not restore the previous page.", error);
      window.location.reload();
    });
  });

  initializePageContent();
})();
