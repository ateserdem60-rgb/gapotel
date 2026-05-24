const bookingForm = document.querySelector("#rezervasyon");
const bookingNote = document.querySelector("#booking-note");
const checkin = bookingForm?.querySelector('input[name="checkin"]');
const checkout = bookingForm?.querySelector('input[name="checkout"]');

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

function toDateInputValue(date) {
  return date.toISOString().slice(0, 10);
}

if (checkin && checkout) {
  checkin.min = toDateInputValue(today);
  checkout.min = toDateInputValue(tomorrow);
  checkin.value = toDateInputValue(today);
  checkout.value = toDateInputValue(tomorrow);

  checkin.addEventListener("change", () => {
    const selected = new Date(checkin.value);
    selected.setDate(selected.getDate() + 1);
    checkout.min = toDateInputValue(selected);
    if (checkout.value <= checkin.value) {
      checkout.value = toDateInputValue(selected);
    }
  });
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const checkinDate = data.get("checkin");
  const checkoutDate = data.get("checkout");
  const room = data.get("room");
  const guests = data.get("guests");
  const fullname = data.get("fullname");
  const phone = data.get("phone");
  const note = data.get("note") || "Yok";

  const message = [
    "Merhaba GAP OTEL, rezervasyon yapmak istiyorum.",
    "",
    `Ad Soyad: ${fullname}`,
    `Telefon: ${phone}`,
    `Giris Tarihi: ${checkinDate}`,
    `Cikis Tarihi: ${checkoutDate}`,
    `Misafir: ${guests}`,
    `Oda: ${room}`,
    `Not: ${note}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/905335930247?text=${encodeURIComponent(message)}`;
  bookingNote.textContent = "Rezervasyon bilgileriniz WhatsApp mesajı olarak hazırlanıyor.";
  window.open(whatsappUrl, "_blank", "noopener");
});

const mapFrame = document.querySelector("#hotel-map");
const openMapLink = document.querySelector("#open-google-map");
const mapButtons = document.querySelectorAll(".map-place");

mapButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const query = button.dataset.mapQuery;
    const encodedQuery = encodeURIComponent(query);

    mapButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    if (mapFrame) {
      mapFrame.src = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
    }

    if (openMapLink) {
      openMapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
    }
  });
});
