/*
  تنظیم اطلاعات تماس دیجی‌مارکت
  فقط مقادیر خالی زیر را با اطلاعات واقعی خودت جایگزین کن.
  نمونه اینستاگرام: https://www.instagram.com/your_page/
  نمونه تلفن: +989121234567
*/
const DIGIMARKET_CONTACT = {
    instagramUrl: "",
    phoneNumber: ""
};

function disableContactCard(card, message) {
    if (!card) return;
    card.removeAttribute("href");
    card.removeAttribute("target");
    card.classList.add("is-disabled");
    card.setAttribute("aria-disabled", "true");
    const value = card.querySelector(".contact-value");
    const action = card.querySelector(".contact-action");
    if (value) value.textContent = message;
    if (action) action.textContent = "هنوز تنظیم نشده";
}

function enableContactCard(card, href, displayText, actionText, openInNewTab = false) {
    if (!card) return;
    card.href = href;
    card.classList.remove("is-disabled");
    card.removeAttribute("aria-disabled");
    if (openInNewTab) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
    }
    const value = card.querySelector(".contact-value");
    const action = card.querySelector(".contact-action");
    if (value) value.textContent = displayText;
    if (action) action.textContent = actionText;
}

const instagramCard = document.getElementById("instagram-card");
const instagramUrl = DIGIMARKET_CONTACT.instagramUrl.trim();
if (instagramUrl && /^https:\/\/www\.instagram\.com\//i.test(instagramUrl)) {
    enableContactCard(instagramCard, instagramUrl, instagramUrl.replace(/\/$/, ""), "مشاهده صفحه", true);
} else {
    disableContactCard(instagramCard, "آیدی اینستاگرام در فایل contact.js ثبت نشده است");
}

const phoneCard = document.getElementById("phone-card");
const phoneNumber = DIGIMARKET_CONTACT.phoneNumber.trim();
const cleanPhone = phoneNumber.replace(/[^\d+]/g, "");
if (cleanPhone.replace(/\D/g, "").length >= 5 && /^\+?\d+$/.test(cleanPhone)) {
    enableContactCard(phoneCard, `tel:${cleanPhone}`, phoneNumber, "تماس تلفنی");
} else {
    disableContactCard(phoneCard, "شماره تماس در فایل contact.js ثبت نشده است");
}
