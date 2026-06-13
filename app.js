/* =======================================================
DATE-MAI-MY-DEAR
app.js
Luxury Edition v2.0
======================================================= */

/* =======================================================
APP STATE
======================================================= */

const STORAGE_KEY = "dateMaiMyDear";

const state = {
accepted: false,
selectedDate: "",
foodCategory: "",
restaurantName: "",
restaurantUrl: "",
coupon: "",
ticketId: "",
createdAt: ""
};

/* =======================================================
LOAD STATE
======================================================= */

function loadState() {

```
const saved = localStorage.getItem(STORAGE_KEY);

if (!saved) return;

try {

    const parsed = JSON.parse(saved);

    Object.assign(state, parsed);

} catch (error) {

    console.error(error);

}
```

}

/* =======================================================
SAVE STATE
======================================================= */

function saveState() {

```
localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(state)
);
```

}

/* =======================================================
STEP MANAGEMENT
======================================================= */

let currentStep = 1;

function showStep(step) {

```
currentStep = step;

document
    .querySelectorAll(".wizard-step")
    .forEach(el => {
        el.style.display = "none";
    });

const target =
    document.getElementById(`step${step}`);

if (target) {
    target.style.display = "block";
}

updateProgress();
```

}

function updateProgress() {

```
const progress =
    document.getElementById("progressBar");

if (!progress) return;

const width =
    (currentStep / 5) * 100;

progress.style.width =
    `${width}%`;
```

}

/* =======================================================
STEP 1
======================================================= */

function acceptInvite() {

```
state.accepted = true;

saveState();

playMusic();

animateOut("step1", () => {

    showStep(2);

});
```

}

function declineInvite() {

```
showLuxuryModal(
    "Don't worry, my dear is paying for everything 😉"
);
```

}

/* =======================================================
STEP 2
======================================================= */

function initCalendar() {

```
const input =
    document.getElementById("datePicker");

if (!input) return;

flatpickr(input, {

    minDate: "today",

    dateFormat: "d F Y",

    disableMobile: true

});
```

}

function saveDateAndContinue() {

```
const input =
    document.getElementById("datePicker");

if (!input || !input.value) {

    alert("กรุณาเลือกวันเดท");

    return;
}

state.selectedDate =
    input.value;

saveState();

animateOut("step2", () => {

    showStep(3);

});
```

}

/* =======================================================
STEP 3
======================================================= */

function selectFood(card, value) {

```
document
    .querySelectorAll(".food-card")
    .forEach(el => {
        el.classList.remove("active");
    });

card.classList.add("active");

state.foodCategory = value;

saveState();
```

}

function saveRestaurantAndContinue() {

```
const restaurantName =
    document.getElementById(
        "restaurantName"
    );

const restaurantUrl =
    document.getElementById(
        "restaurantUrl"
    );

if (!state.foodCategory) {

    alert("กรุณาเลือกประเภทอาหาร");

    return;

}

state.restaurantName =
    restaurantName?.value || "";

state.restaurantUrl =
    restaurantUrl?.value || "";

saveState();

animateOut("step3", () => {

    showStep(4);

});
```

}

/* =======================================================
STEP 4
======================================================= */

const coupons = [

```
"มื้อนี้เค้าขอเป็นเจ้ามือดูแลเธอเอง 💳",

"บริการรถรับส่งส่วนตัวถึงหน้าบ้านระดับ VIP 🚗",

"ตามใจเธอทุกอย่างในเดทนี้ 1 วันเต็ม 👑"
```

];

function openEnvelope() {

```
if (state.coupon) return;

const random =
    Math.floor(
        Math.random() *
        coupons.length
    );

state.coupon =
    coupons[random];

saveState();

const result =
    document.getElementById(
        "couponResult"
    );

if (result) {

    result.innerHTML =
        state.coupon;

    result.style.display =
        "block";

    gsap.from(
        result,
        {
            scale: 0,
            opacity: 0,
            duration: .7
        }
    );

}
```

}

function continueToTicket() {

```
if (!state.coupon) {

    alert(
        "กรุณาเปิดซองก่อน ❤️"
    );

    return;

}

generateTicket();

showStep(5);
```

}

/* =======================================================
TICKET ID
======================================================= */

function generateTicketId() {

```
const random =
    Math.floor(
        1000 +
        Math.random() * 9000
    );

return `DMD-${new Date().getFullYear()}-${random}`;
```

}

/* =======================================================
GENERATE TICKET
======================================================= */

function generateTicket() {

```
if (!state.ticketId) {

    state.ticketId =
        generateTicketId();

}

if (!state.createdAt) {

    state.createdAt =
        new Date()
        .toLocaleString("th-TH");

}

saveState();

setText(
    "ticketDate",
    state.selectedDate
);

setText(
    "ticketFood",
    state.foodCategory
);

setText(
    "ticketRestaurant",
    state.restaurantName
);

setText(
    "ticketCoupon",
    state.coupon
);

setText(
    "ticketId",
    state.ticketId
);

createQRCode();
```

}

/* =======================================================
QR CODE
======================================================= */

function createQRCode() {

```
const qr =
    document.getElementById(
        "ticketQr"
    );

if (!qr) return;

qr.innerHTML = "";

const data =
```

`DATE WITH MY DEAR

Date:
${state.selectedDate}

Food:
${state.foodCategory}

Restaurant:
${state.restaurantName}

Coupon:
${state.coupon}

Ticket:
${state.ticketId}`;

```
new QRCode(
    qr,
    {
        text: data,
        width: 120,
        height: 120
    }
);
```

}

/* =======================================================
SAVE TICKET
======================================================= */

async function saveTicket() {

```
const ticket =
    document.getElementById(
        "goldenTicket"
    );

if (!ticket) return;

try {

    const canvas =
        await html2canvas(
            ticket,
            {
                scale: 3,
                backgroundColor: null,
                useCORS: true
            }
        );

    canvas.toBlob(async blob => {

        const file =
            new File(
                [blob],
                "date-with-my-dear.png",
                {
                    type: "image/png"
                }
            );

        if (
            navigator.canShare &&
            navigator.canShare({
                files:[file]
            })
        ) {

            await navigator.share({

                title:
                "Date With My Dear",

                files:[file]

            });

        }
        else {

            const link =
                document.createElement(
                    "a"
                );

            link.href =
                URL.createObjectURL(
                    blob
                );

            link.download =
                "date-with-my-dear.png";

            link.click();

        }

    });

} catch (error) {

    console.error(error);

    alert(
        "ไม่สามารถบันทึกภาพได้"
    );

}
```

}

/* =======================================================
MUSIC
======================================================= */

function playMusic() {

```
const audio =
    document.getElementById(
        "bgMusic"
    );

if (!audio) return;

audio.volume = 0.3;

audio.play().catch(() => {

    console.log(
        "Autoplay blocked"
    );

});
```

}

/* =======================================================
MODAL
======================================================= */

function showLuxuryModal(message) {

```
const modal =
    document.getElementById(
        "luxuryModal"
    );

const content =
    document.getElementById(
        "modalMessage"
    );

if (!modal) {

    alert(message);

    return;

}

content.innerHTML =
    message;

modal.style.display =
    "flex";
```

}

function closeModal() {

```
const modal =
    document.getElementById(
        "luxuryModal"
    );

if (modal) {

    modal.style.display =
        "none";

}
```

}

/* =======================================================
UTIL
======================================================= */

function setText(id, value) {

```
const element =
    document.getElementById(id);

if (!element) return;

element.innerText =
    value || "-";
```

}

function animateOut(id, callback) {

```
const element =
    document.getElementById(id);

if (!element) {

    callback();

    return;

}

gsap.to(
    element,
    {
        opacity:0,
        y:-20,
        duration:.4,
        onComplete:callback
    }
);
```

}

/* =======================================================
INIT
======================================================= */

document.addEventListener(
"DOMContentLoaded",
() => {

```
    loadState();

    initCalendar();

    showStep(1);

    gsap.from(
        ".glass-card",
        {
            opacity:0,
            y:30,
            duration:1
        }
    );

}
```

);
