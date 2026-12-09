```javascript
// ============================================================================
// Helping Hand Org. - মাসিক ফান্ড অডিট ও সদস্য সংখ্যা কনফিগারেশন (data.js)
// প্রতি মাসে শুধু এই ফাইলের মানগুলো পরিবর্তন করলেই ওয়েবসাইট আপডেট হয়ে যাবে।
// ============================================================================

const siteAuditData = {
    // ১. ফান্ড অডিট তথ্য (টাকার অঙ্ক ও লেবেল)
    fundAudit: {
        totalFund: "৳ ১,৫০,০০০",        // মোট ফান্ডের পরিমাণ
        totalFundLabel: "সর্বমোট জমা",

        remainingFund: "৳ ৬৫,০০০",      // অবশিষ্ট ফান্ডের পরিমাণ
        remainingFundLabel: "বর্তমান জমা",

        expenseFund: "৳ ৮৫,০০০",        // খরচের ফান্ডের পরিমাণ
        expenseFundLabel: "মানবিক ব্যয়"
    },

    // ২. সদস্য সংখ্যা অডিট তথ্য
    membersAudit: {
        countText: "৪৫+",              // সদস্য সংখ্যা (যেমন: "৪৫+" বা "৫০ জন")
        subLabel: "জন নিবেদিত সদস্য"
    }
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
```
