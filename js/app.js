(() => {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  const undoButton = document.getElementById("undo-button");
  let pendingRemoval = null;
  let undoTimer = null;

  function showUndo(card, list, message) {
    clearTimeout(undoTimer);
    if (pendingRemoval?.card?.isConnected === false) pendingRemoval = null;
    pendingRemoval = {card, list};
    toastMessage.textContent = `${message} · Undo in 3s`;
    toast.hidden = false;
    undoTimer = setTimeout(() => {
      if (pendingRemoval?.card === card) pendingRemoval = null;
      toast.hidden = true;
    }, 3000);
  }

  function removeCard(card, list, message) {
    card.classList.add("removing");
    card.style.opacity = "0";
    card.style.transform = "translateX(24px)";
    setTimeout(() => {
      card.remove();
      const empty = document.querySelector(list.id === "basic-list" ? ".basic-empty" : ".premium-empty");
      if (!list.querySelector(".basic-card, .premium-card")) empty.hidden = false;
    }, 210);
    showUndo(card, list, message);
  }

  document.querySelectorAll(".basic-card").forEach(card => {
    card.querySelector(".basic-remove").addEventListener("click", () => {
      removeCard(card, document.getElementById("basic-list"), "Item Removed!");
    });
  });

  document.querySelectorAll(".premium-card").forEach(card => {
    const track = card.querySelector("[data-swipe-track]");
    const thumb = track.querySelector(".swipe-thumb");
    const progress = track.querySelector(".swipe-progress");
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let currentLeft = 0;
    let maxLeft = 0;

    function measure() {
      maxLeft = Math.max(0, track.clientWidth - thumb.offsetWidth);
    }
    function setPosition(left) {
      currentLeft = Math.max(0, Math.min(maxLeft, left));
      thumb.style.left = `${currentLeft}px`;
      progress.style.width = `${currentLeft + thumb.offsetWidth}px`;
      progress.style.opacity = String(.12 + .28 * (currentLeft / (maxLeft || 1)));
    }
    function reset() {
      setPosition(0);
      dragging = false;
      thumb.style.transition = "left .2s ease";
      progress.style.transition = "width .2s ease";
      setTimeout(() => {
        thumb.style.transition = "";
        progress.style.transition = "";
      }, 220);
    }
    thumb.addEventListener("pointerdown", event => {
      measure();
      dragging = true;
      startX = event.clientX;
      startLeft = currentLeft;
      thumb.setPointerCapture(event.pointerId);
      thumb.style.transition = "none";
      progress.style.transition = "none";
      event.preventDefault();
    });
    thumb.addEventListener("pointermove", event => {
      if (!dragging) return;
      setPosition(startLeft + event.clientX - startX);
    });
    function finishSwipe() {
      if (!dragging) return;
      dragging = false;
      if (maxLeft > 0 && currentLeft >= maxLeft * .78) {
        removeCard(card, document.getElementById("premium-list"), "Item Removed!");
      } else {
        reset();
      }
    }
    thumb.addEventListener("pointerup", finishSwipe);
    thumb.addEventListener("pointercancel", reset);
    thumb.addEventListener("lostpointercapture", finishSwipe);
    thumb.addEventListener("click", event => {
      if (event.detail === 0) {
        removeCard(card, document.getElementById("premium-list"), "Item Removed!");
      }
    });
    window.addEventListener("resize", () => {
      if (!dragging) {
        measure();
        setPosition(0);
      }
    });
    measure();
  });

  undoButton.addEventListener("click", () => {
    if (!pendingRemoval) return;
    clearTimeout(undoTimer);
    const {card, list} = pendingRemoval;
    card.style.opacity = "";
    card.style.transform = "";
    card.classList.remove("removing");
    const empty = document.querySelector(list.id === "basic-list" ? ".basic-empty" : ".premium-empty");
    empty.hidden = true;
    const cards = [...list.children].filter(el => el.matches(".basic-card, .premium-card"));
    const order = card.dataset.product === "headphones" ? 0 : 1;
    if (order === 0 && cards.length) list.insertBefore(card, cards[0]);
    else list.append(card);
    pendingRemoval = null;
    toast.hidden = true;
  });
})();
