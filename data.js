// ============================================================================
// Helping Hand Org. - মাসিক ফান্ড অডিট ও সদস্য সংখ্যা কনফিগারেশন (data.js)
// প্রতি মাসে শুধু এই ফাইলের মানগুলো পরিবর্তন করলেই ওয়েবসাইট আপডেট হয়ে যাবে।
// ============================================================================

const siteAuditData = {
    // ১. ফান্ড অডিট তথ্য (টাকার অঙ্ক ও লেবেল)
    fundAudit: {
        totalFund: "৳ ১,২০০",        // মোট ফান্ডের পরিমাণ
        totalFundLabel: "সর্বমোট জমা",

        remainingFund: "৳ ১,০৭০",      // অবশিষ্ট ফান্ডের পরিমাণ
        remainingFundLabel: "বর্তমান জমা",

        expenseFund: "৳ ১৩০",        // খরচের ফান্ডের পরিমাণ
        expenseFundLabel: "মানবিক ব্যয়"
    },

    // ২. সদস্য সংখ্যা অডিট তথ্য
    membersAudit: {
        countText: "১৫+",              // সদস্য সংখ্যা (যেমন: "৪৫+" বা "৫০ জন")
        subLabel: "জন নিবেদিত সদস্য"
    },
    // সর্বশেষ অডিটের তারিখ ও সময়
auditLastUpdated: "2026-12-19T18:30:00+06:00"
};

// ============================================================================
// ডাইনামিক রেন্ডারিং ফাংশন (data.js থেকে index.html-এ মান বসানোর লজিক)
// ============================================================================
(function renderAuditFromData() {
    "use strict";

    function applyAuditData() {
        try {
            if (typeof siteAuditData === "undefined") {
                return;
            }

            const { fundAudit, membersAudit } = siteAuditData;

            const updates = [
                { id: "audit-total-fund", value: fundAudit?.totalFund },
                { id: "audit-total-fund-label", value: fundAudit?.totalFundLabel },
                { id: "audit-remaining-fund", value: fundAudit?.remainingFund },
                { id: "audit-remaining-fund-label", value: fundAudit?.remainingFundLabel },
                { id: "audit-expense-fund", value: fundAudit?.expenseFund },
                { id: "audit-expense-fund-label", value: fundAudit?.expenseFundLabel },
                { id: "audit-members-count", value: membersAudit?.countText },
                { id: "audit-members-sublabel", value: membersAudit?.subLabel }
            ];

            updates.forEach(({ id, value }) => {
                if (typeof value === "string" && value.trim() !== "") {
                    const element = document.getElementById(id);
                    if (element) {
                        element.textContent = value;
                    }
                }
            });
            
const updated = new Date(siteAuditData.auditLastUpdated);

const dateEl = document.getElementById("audit-last-updated");

if (dateEl) {
    dateEl.textContent = Number.isNaN(updated.getTime())
        ? "তারিখ সেট করা হয়নি"
        : new Intl.DateTimeFormat("bn-BD", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }).format(updated);
}

if (window.hhAuditTimer) {
    clearInterval(window.hhAuditTimer);
}

const elapsedEl = document.getElementById("audit-elapsed");

if (elapsedEl) {
    if (Number.isNaN(updated.getTime())) {
        elapsedEl.textContent = "—";
    } else {
        let previousNumber = "";

        const renderDigitCards = (number) => {
            if (number === previousNumber) return;

            previousNumber = number;
            elapsedEl.replaceChildren();

            Array.from(number).forEach((digit) => {
                const card = document.createElement("span");
                card.className = "audit-digit-card";
                card.textContent = digit;
                elapsedEl.appendChild(card);
            });
        };

        const updateElapsed = () => {
            const difference = Math.max(
                0,
                Date.now() - updated.getTime()
            );

            const elapsedDays = Math.floor(
                difference / 86400000
            );

            const formattedNumber = new Intl.NumberFormat(
                "bn-BD",
                {
                    minimumIntegerDigits: 4,
                    useGrouping: false
                }
            ).format(elapsedDays);

            renderDigitCards(formattedNumber);
        };

        updateElapsed();

        window.hhAuditTimer = window.setInterval(
            updateElapsed,
            60000
        );
    }
}

        } catch (error) {
            console.error("data.js থেকে অডিট তথ্য লোড করতে সমস্যা হয়েছে:", error);
        }
    }

    // DOM প্রস্তুত হলেই তথ্য বসাবে (অথবা সাথে সাথে যদি ইতিমধ্যে লোড হয়ে থাকে)
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyAuditData);
    } else {
        applyAuditData();
    }
})();
