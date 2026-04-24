window.onload = function () {
    setTimeout(() => {
        document.getElementById("splash").style.display = "none";
        document.getElementById("main").style.display = "block";
    }, 3000);
};

function book(course) {

    const name = prompt("اكتب اسمك:");
    const phoneUser = prompt("اكتب رقمك:");
    const age = prompt("اكتب سنك:");

    if (!name || !phoneUser || !age) return;

    const message =
`📌 حجز جديد - Shark Academy
الاسم: ${name}
السن: ${age}
رقم: ${phoneUser}
الكورس: ${course}`;

    const phone = "201008196574";

    window.location.href =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}