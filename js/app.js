(function initSamneRide() {
  const wizardStage = document.getElementById("wizardStage");
  const wizardTapNote = document.getElementById("wizardTapNote");
  const cosmicBonus = document.getElementById("cosmicBonus");
  const shareBtn = document.getElementById("shareBtn");
  const shareStatus = document.getElementById("shareStatus");

  const cosmicTwists = [
    "Orb reading: Your driver knows a shortcut that adds 9 minutes and 100% character.",
    "Orb reading: The person in the next auto is also pretending to check work emails.",
    "Orb reading: Green light ahead. Do not blink or someone will cut in from the left.",
    "Orb reading: Good news, your meter is still cheaper than a surge cab."
  ];

  let twistIndex = 1;

  if (wizardStage && cosmicBonus && wizardTapNote) {
    wizardStage.addEventListener("click", () => {
      wizardStage.classList.remove("zap");
      void wizardStage.offsetWidth;
      wizardStage.classList.add("zap");

      cosmicBonus.textContent = cosmicTwists[twistIndex % cosmicTwists.length];
      wizardTapNote.textContent = "Tap the Wizard again for another orb reading";
      twistIndex += 1;
    });
  }

  if (shareBtn && shareStatus) {
    const shareText = "The Rickshaw Gods have a message for your ride: The Bandra signal will turn green the exact second you give up and look down at your phone. Spotted on Samne inside a Mumbai auto.";

    shareBtn.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Samne | The Rickshaw Gods Have a Message",
            text: shareText,
            url: window.location.href
          });
          shareStatus.textContent = "Sent to your crew.";
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(shareText);
          shareStatus.textContent = "Copied to clipboard. Paste it in the group chat.";
          return;
        } catch (_) {
          // Fallback below
        }
      }

      const waUrl = "https://wa.me/?text=" + encodeURIComponent(shareText);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      shareStatus.textContent = "Opening WhatsApp to share.";
    });
  }
})();
