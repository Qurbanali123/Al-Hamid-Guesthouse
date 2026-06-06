function getBookingEmail() {
  const email = import.meta.env.VITE_BOOKING_EMAIL;
  if (!email) {
    throw new Error("Booking email is not configured. Set VITE_BOOKING_EMAIL in your .env file.");
  }
  return email;
}

export function formatBookingDetails(data) {
  return [
    "New Room Booking — AL Hamid Guest House",
    "",
    `Booking ID: ${data.bookingId || "N/A"}`,
    `Guest Name: ${data.guestName || "—"}`,
    `Phone: ${data.phone || "—"}`,
    `Email: ${data.email || "—"}`,
    `Room: ${data.room}`,
    `Check In: ${data.checkIn}`,
    `Check Out: ${data.checkOut}`,
    `Guests: ${data.guests}`,
    `Nights: ${data.nights ?? "—"}`,
    `Total: ${data.total ? `PKR ${Number(data.total).toLocaleString()}` : "—"}`,
  ].join("\n");
}

export async function sendBookingEmail(data) {
  const bookingEmail = getBookingEmail();

  const response = await fetch(`https://formsubmit.co/ajax/${bookingEmail}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `New Room Booking — ${data.room}`,
      _captcha: "false",
      _template: "table",
      booking_id: data.bookingId || "",
      guest_name: data.guestName,
      guest_email: data.email,
      phone: data.phone,
      room: data.room,
      check_in: data.checkIn,
      check_out: data.checkOut,
      guests: data.guests,
      nights: String(data.nights ?? ""),
      total: data.total ? `PKR ${Number(data.total).toLocaleString()}` : "",
      message: formatBookingDetails(data),
    }),
  });

  if (!response.ok) {
    throw new Error("Could not send booking email. Please try again.");
  }

  return response.json();
}

export const BOOKING_SUCCESS_MSG =
  "You have booked the room! Our team will connect with you in a moment.";
