
// 1. Mengambil wadah buku dari HTML
const bookElement = document.getElementById("book");

// 2. Membuat mesin flipbook
const pageFlip = new St.PageFlip(
    bookElement,
    {
        width: 400,
        height: 600,

        size: "stretch",

        minWidth: 280,
        maxWidth: 550,

        minHeight: 420,
        maxHeight: 800,

        drawShadow: true,

        flippingTime: 1000,

        usePortrait: true,

        startPage: 0,

        autoSize: true,

        maxShadowOpacity: 0.35,

        showCover: true,

        mobileScrollSupport: true,

        swipeDistance: 30,

        useMouseEvents: true
    }
);

// 3. Memasukkan halaman HTML ke mesin flipbook
pageFlip.loadFromHTML(
    document.querySelectorAll(".page")
);

// 4. Mendeteksi halaman yang sedang dibuka
pageFlip.on("flip", (event) => {

    console.log(
        "Halaman sekarang:",
        event.data + 1
    );

});
const fullscreenButton = document.getElementById("fullscreen-btn");
const bookStage = document.querySelector(".book-stage");

fullscreenButton.addEventListener("click", async () => {

    if (!document.fullscreenElement) {

        try {
            await bookStage.requestFullscreen();
        } catch (error) {
            console.error("Gagal masuk fullscreen:", error);
        }

    } else {

        await document.exitFullscreen();

    }

});

document.addEventListener("fullscreenchange", () => {

    if (document.fullscreenElement) {
        fullscreenButton.textContent = "✕";
        fullscreenButton.setAttribute("aria-label", "Keluar fullscreen");
    } else {
        fullscreenButton.textContent = "⛶";
        fullscreenButton.setAttribute("aria-label", "Masuk fullscreen");
    }

});