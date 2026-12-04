(function initSamneRide() {
  const wizardStage = document.getElementById("wizardStage");
  const wizardTapNote = document.getElementById("wizardTapNote");
  const cosmicBonus = document.getElementById("cosmicBonus");
  const shareBtn = document.getElementById("shareBtn");
  const shareStatus = document.getElementById("shareStatus");

  const tierButtons = document.querySelectorAll(".tier-btn");
  const numbersPanel = document.getElementById("numbersPanel");
  const metricPassengers = document.getElementById("metricPassengers");
  const metricMinutes = document.getElementById("metricMinutes");
  const metricCostPassenger = document.getElementById("metricCostPassenger");
  const metricCostMinute = document.getElementById("metricCostMinute");

  const externalButtons = document.querySelectorAll("[data-external]");

  const cosmicTwists = [
    "Orb reading: Your driver knows a shortcut that adds 9 minutes and 100% character.",
    "Orb reading: The person in the next auto is also pretending to check work emails.",
    "Orb reading: Green light ahead. Do not blink or someone will cut in from the left.",
    "Orb reading: Good news, your meter is still cheaper than a surge cab."
  ];

  const tierData = {
    "20": {
      passengers: "21,600",
      minutes: "2,60,000",
      costPassenger: "₹1.85",
      costMinute: "₹0.15"
    },
    "50": {
      passengers: "54,000",
      minutes: "6,48,000",
      costPassenger: "₹1.57",
      costMinute: "₹0.13"
    },
    "100": {
      passengers: "1,08,000",
      minutes: "12,96,000",
      costPassenger: "₹1.39",
      costMinute: "₹0.12"
    }
  };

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

  tierButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tier = btn.getAttribute("data-tier");
      const data = tier ? tierData[tier] : null;
      if (!data || !numbersPanel) return;

      tierButtons.forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });

      numbersPanel.classList.add("updating");
      window.setTimeout(() => {
        metricPassengers.textContent = data.passengers;
        metricMinutes.textContent = data.minutes;
        metricCostPassenger.textContent = data.costPassenger;
        metricCostMinute.textContent = data.costMinute;
        numbersPanel.classList.remove("updating");
      }, 120);
    });
  });

  const allowedExternalUrls = new Set([
    "https://wa.me/917506698348",
    "https://www.linkedin.com/company/samne/"
  ]);

  externalButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetUrl = btn.getAttribute("data-external");
      if (targetUrl && allowedExternalUrls.has(targetUrl)) {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    });
  });
})();
