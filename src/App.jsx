import { useState, useEffect } from "react";
import "./App.css";
import { sendBookingEmail, BOOKING_SUCCESS_MSG } from "./services/email";
import logo from "./assets/logo.png";
import pic1 from "./assets/1.jpeg";
import pic2 from "./assets/12.jpeg";
import pic3 from "./assets/123.jpeg";
import pic4 from "./assets/1234.jpeg";
import pic5 from "./assets/12345.jpeg";

const FONT = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=Montserrat:wght@300;400;500;600&display=swap";

const rooms = [
  { id: 1, name: "Standard Room",  type: "Cozy & Comfortable",   price: "PKR 2,500 / night", image: pic1, beds: "2 Beds",          guests: "2 Guests", size: "25 m²", desc: "A warm and cozy room with two comfortable beds, air conditioning, and purple LED ceiling lights.", features: ["Free WiFi", "Air Conditioning", "TV", "Private Bathroom", "Sofa"] },
  { id: 2, name: "Deluxe Room",    type: "Spacious & Stylish",   price: "PKR 3,000 / night", image: pic2, beds: "2 Beds",          guests: "3 Guests", size: "35 m²", desc: "A stylish black-themed room with a king bed, single bed, sofa, mirror, and purple LED ambiance.", features: ["Free WiFi", "Air Conditioning", "TV", "Mirror", "Sofa", "Private Bathroom"] },
  { id: 3, name: "Family Suite",   type: "Perfect for Families", price: "PKR 3,500 / night", image: pic3, beds: "2 Queen Beds",    guests: "4 Guests", size: "55 m²", desc: "A spacious family room with two queen beds, calligraphy wall art, sofa, and elegant marble walls.", features: ["Free WiFi", "Air Conditioning", "TV", "Sofa", "Marble Walls", "2 Bathrooms"] },
  { id: 4, name: "Triple Room",    type: "Great for Groups",     price: "PKR 3,000 / night", image: pic4, beds: "2 Beds + Sofa",  guests: "3 Guests", size: "45 m²", desc: "A comfortable room with two beds, a sofa, and warm decor — perfect for small groups or families.", features: ["Free WiFi", "Air Conditioning", "Sofa", "Private Bathroom", "Purple LED Lights"] },
];

function useBreakpoint() {
  const get = () => {
    const w = window.innerWidth;
    if (w <= 768) return "mobile";
    if (w <= 1024) return "tablet";
    return "desktop";
  };
  const [bp, setBp] = useState(get);
  useEffect(() => {
    const onResize = () => setBp(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return {
    bp,
    isMobile: bp === "mobile",
    isTablet: bp === "tablet",
    isDesktop: bp === "desktop",
    isSmall: bp !== "desktop",
    pick: (m, t, d) => (bp === "mobile" ? m : bp === "tablet" ? t : d),
  };
}

// ── BOOKING COUNTER COMPONENT ──
function parseGuestCount(guests) {
  const n = parseInt(String(guests), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function getNightlyPrice(guestCount) {
  const count = Math.max(1, guestCount);
  if (count <= 1) return 2000;
  return 2500 + (count - 2) * 500;
}

function formatNightlyPrice(guestCount) {
  return `PKR ${getNightlyPrice(guestCount).toLocaleString()} / night`;
}

const bookingFieldStyle = {
  width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff", padding: "12px 16px", fontSize: 13, outline: "none", boxSizing: "border-box",
};
const bookingLabelStyle = {
  fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#c9a96e",
  display: "block", marginBottom: 10,
};

function BookingCounter() {
  const { pick } = useBreakpoint();
  const [checkIn, setCheckIn]   = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests]     = useState("1 Guest");
  const [room, setRoom]         = useState("");
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone]       = useState("");
  const [email, setEmail]       = useState("");
  const [step, setStep]         = useState(1); // 1=form, 2=confirm, 3=done
  const [bookingId, setBookingId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]       = useState("");
  const [count, setCount]       = useState(247);

  useEffect(() => {
    const t = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 2));
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 0;

  const roomName = room.split(" —")[0];
  const guestCount = parseGuestCount(guests);
  const nightlyRate = getNightlyPrice(guestCount);
  const total = roomName ? nightlyRate * nights : 0;
  const canProceed = checkIn && checkOut && room && guestName && phone && email && nights >= 1;

  const handleBook = () => {
    if (!canProceed) return;
    setBookingId("AGH-" + Math.floor(10000 + Math.random() * 90000));
    setError("");
    setStep(2);
  };

  const handleConfirm = async () => {
    setSubmitting(true);
    setError("");
    try {
      await sendBookingEmail({
        bookingId,
        guestName,
        phone,
        email,
        room: roomName,
        checkIn,
        checkOut,
        guests,
        nights,
        total,
      });
      setCount(c => c + 1);
      setStep(3);
    } catch (err) {
      setError(err.message || "Could not send booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: "#0f0f0f", padding: pick("50px 16px", "70px 32px", "90px 60px"), borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ textAlign: "center", marginBottom: pick(36, 48, 60) }}>
        <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Reserve Your Room ✦</span>
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 42, 52), fontWeight: 300, color: "#fff", marginBottom: 12 }}>Book Your Stay</h2>
        <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto 20px" }} />
        {/* Live counter */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#1a1a1a", border: "1px solid rgba(201,169,110,0.2)", padding: "10px 24px" }}>
          <div style={{ width: 8, height: 8, background: "#4caf50", borderRadius: "50%", animation: "pulse 1.5s infinite" }} />
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
            <span style={{ color: "#c9a96e", fontWeight: 600, fontSize: 16 }}>{count}</span> guests booked this month
          </span>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }`}</style>

      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {step === 1 && (
          <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.07)", padding: pick(20, 32, 48) }}>
            <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "1fr 1fr", "1fr 1fr"), gap: pick(16, 20, 24), marginBottom: 24 }}>
              {/* Check In */}
              <div>
                <label style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 10 }}>Check In Date</label>
                <input type="date" className="date-input" value={checkIn} onChange={e => setCheckIn(e.target.value)}
                  style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "14px 16px", fontSize: 13, outline: "none", boxSizing: "border-box", colorScheme: "dark" }} />
              </div>
              {/* Check Out */}
              <div>
                <label style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 10 }}>Check Out Date</label>
                <input type="date" className="date-input" value={checkOut} onChange={e => setCheckOut(e.target.value)}
                  style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "14px 16px", fontSize: 13, outline: "none", boxSizing: "border-box", colorScheme: "dark" }} />
              </div>
              {/* Guests */}
              <div>
                <label style={bookingLabelStyle}>Number of Guests</label>
                <select value={guests} onChange={e => setGuests(e.target.value)} style={bookingFieldStyle}>
                  {["1 Guest","2 Guests","3 Guests","4 Guests","5 Guests","6 Guests"].map(o => <option key={o} style={{ background: "#1e1e1e" }}>{o}</option>)}
                </select>
              </div>
              {/* Room */}
              <div>
                <label style={bookingLabelStyle}>Select Room</label>
                <select value={room} onChange={e => setRoom(e.target.value)} style={bookingFieldStyle}>
                  <option value="" style={{ background: "#1e1e1e" }}>-- Choose a Room --</option>
                  {rooms.map(r => <option key={r.id} style={{ background: "#1e1e1e" }}>{r.name} — {formatNightlyPrice(guestCount)}</option>)}
                </select>
              </div>
              {/* Contact */}
              <div>
                <label style={bookingLabelStyle}>Your Name</label>
                <input type="text" value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Full name" style={bookingFieldStyle} />
              </div>
              <div>
                <label style={bookingLabelStyle}>Phone Number</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 000 0000" style={bookingFieldStyle} />
              </div>
              <div style={{ gridColumn: pick("auto", "1 / -1", "1 / -1") }}>
                <label style={bookingLabelStyle}>Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={{ ...bookingFieldStyle, marginBottom: 0 }} />
              </div>
            </div>
            {/* Summary */}
            {nights > 0 && room && (
              <div style={{ background: "#1a1a1a", border: "1px solid rgba(201,169,110,0.2)", padding: "20px 24px", marginBottom: 24, display: "flex", flexDirection: pick("column", "row", "row"), justifyContent: "space-between", alignItems: pick("flex-start", "center", "center"), gap: pick(12, 0, 0) }}>
                <div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>{nights} night{nights > 1 ? "s" : ""} · {guests} · {room.split(" —")[0]}</div>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 28, color: "#c9a96e" }}>PKR {total.toLocaleString()}</div>
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "right" }}>
                  <div>{checkIn} → {checkOut}</div>
                  <div style={{ color: "#4caf50", marginTop: 4 }}>✓ Room Available</div>
                </div>
              </div>
            )}
            <button onClick={handleBook}
              style={{ width: "100%", background: canProceed ? "#c9a96e" : "#333", color: canProceed ? "#1a1205" : "#666", border: "none", padding: "18px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: canProceed ? "pointer" : "not-allowed", transition: "all 0.3s" }}>
              {canProceed ? "Proceed to Confirm Booking" : "Fill In All Details to Continue"}
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.3)", padding: pick(24, 36, 48), textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 20 }}>📋</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(26, 30, 34), color: "#fff", marginBottom: 8 }}>Confirm Your Booking</h3>
            <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto 32px" }} />
            <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "1fr 1fr", "1fr 1fr"), gap: 16, textAlign: "left", marginBottom: 32 }}>
              {[
                { l: "Booking ID",   v: bookingId },
                { l: "Guest Name",   v: guestName },
                { l: "Phone",        v: phone },
                { l: "Email",        v: email },
                { l: "Room",         v: roomName },
                { l: "Check In",     v: checkIn },
                { l: "Check Out",    v: checkOut },
                { l: "Guests",       v: guests },
                { l: "Nights",       v: `${nights} night${nights > 1 ? "s" : ""}` },
                { l: "Total Amount", v: `PKR ${total.toLocaleString()}` },
              ].map((item, i) => (
                <div key={i} style={{ background: "#1a1a1a", padding: "16px 20px", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#c9a96e", marginBottom: 6 }}>{item.l}</div>
                  <div style={{ fontSize: 14, color: "#fff" }}>{item.v}</div>
                </div>
              ))}
            </div>
            {error && <p style={{ color: "#f44336", fontSize: 13, marginBottom: 20 }}>{error}</p>}
            <div style={{ display: "flex", flexDirection: pick("column", "row", "row"), gap: 16 }}>
              <button onClick={() => setStep(1)} disabled={submitting} style={{ flex: 1, background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "16px", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? 0.6 : 1 }}>← Go Back</button>
              <button onClick={handleConfirm} disabled={submitting} style={{ flex: pick(1, 2, 2), background: submitting ? "#8a7349" : "#c9a96e", color: "#1a1205", border: "none", padding: "16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer" }}>{submitting ? "Sending..." : "✓ Confirm Booking"}</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.3)", padding: pick(32, 48, 60), textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 24 }}>✓</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(24, 30, 36), color: "#c9a96e", marginBottom: 20, lineHeight: 1.4 }}>{BOOKING_SUCCESS_MSG}</h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2, marginBottom: 8 }}>Thank you for choosing AL Hamid Guest House.</p>
            <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, color: "#fff", marginBottom: 32 }}>Your Booking ID: <span style={{ color: "#c9a96e" }}>{bookingId}</span></p>
            <button onClick={() => { setStep(1); setCheckIn(""); setCheckOut(""); setRoom(""); setGuests("1 Guest"); setGuestName(""); setPhone(""); setEmail(""); setError(""); }}
              style={{ background: "#c9a96e", color: "#1a1205", border: "none", padding: "16px 48px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>
              Book Another Room
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── ROOM DETAIL BOOKING PANEL ──
function RoomBookingPanel({ room }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1 Guest");
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 0;
  const guestCount = parseGuestCount(guests);
  const nightlyRate = getNightlyPrice(guestCount);
  const total = nightlyRate * nights;
  const canSubmit = checkIn && checkOut && guestName && phone && email && nights >= 1;

  const handleBook = async () => {
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const bookingId = "AGH-" + Math.floor(10000 + Math.random() * 90000);
      await sendBookingEmail({
        bookingId,
        guestName,
        phone,
        email,
        room: room.name,
        checkIn,
        checkOut,
        guests,
        nights,
        total,
      });
      setDone(true);
    } catch (err) {
      setError(err.message || "Could not send booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const labelStyle = { fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 };
  const inputStyle = { width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 16px", marginBottom: 20, fontSize: 13, outline: "none", boxSizing: "border-box", colorScheme: "dark" };

  if (done) {
    return (
      <div style={{ textAlign: "center", padding: "24px 0" }}>
        <div style={{ fontSize: 52, color: "#c9a96e", marginBottom: 20 }}>✓</div>
        <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 24, color: "#c9a96e", lineHeight: 1.5, marginBottom: 12 }}>{BOOKING_SUCCESS_MSG}</p>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>Thank you for choosing AL Hamid Guest House.</p>
      </div>
    );
  }

  return (
    <>
      <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 36, color: "#c9a96e", marginBottom: 4 }}>{formatNightlyPrice(guestCount)}</p>
      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>per night, taxes included</p>
      {["Check In", "Check Out"].map((l, i) => (
        <div key={i}>
          <label style={labelStyle}>{l}</label>
          <input type="date" className="date-input" value={i === 0 ? checkIn : checkOut}
            onChange={e => (i === 0 ? setCheckIn : setCheckOut)(e.target.value)} style={inputStyle} />
        </div>
      ))}
      <label style={labelStyle}>Guests</label>
      <select value={guests} onChange={e => setGuests(e.target.value)} style={inputStyle}>
        {["1 Guest","2 Guests","3 Guests","4 Guests","5 Guests","6 Guests"].map(o => <option key={o} style={{ background: "#1e1e1e" }}>{o}</option>)}
      </select>
      <label style={labelStyle}>Your Name</label>
      <input type="text" value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Full name" style={inputStyle} />
      <label style={labelStyle}>Phone Number</label>
      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 000 0000" style={inputStyle} />
      <label style={labelStyle}>Email Address</label>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={inputStyle} />
      {nights > 0 && (
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>
          {nights} night{nights > 1 ? "s" : ""} · Total: <span style={{ color: "#c9a96e" }}>PKR {total.toLocaleString()}</span>
        </p>
      )}
      {error && <p style={{ color: "#f44336", fontSize: 12, marginBottom: 16 }}>{error}</p>}
      <button onClick={handleBook} disabled={!canSubmit || submitting}
        style={{ width: "100%", background: canSubmit && !submitting ? "#c9a96e" : "#333", color: canSubmit && !submitting ? "#1a1205" : "#666", border: "none", padding: "18px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: canSubmit && !submitting ? "pointer" : "not-allowed" }}>
        {submitting ? "Sending..." : "Book This Room"}
      </button>
    </>
  );
}

// ── NAV (used on all pages) ──
function Nav({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pick, isMobile } = useBreakpoint();

  useEffect(() => { setMenuOpen(false); }, [page]);

  const linkStyle = (item) => ({
    color: page === item.toLowerCase() ? "#c9a96e" : "rgba(255,255,255,0.85)",
    textDecoration: "none", fontSize: pick(12, 11, 11), letterSpacing: 3,
    textTransform: "uppercase", cursor: "pointer", fontWeight: 500,
    paddingBottom: 4,
    borderBottom: page === item.toLowerCase() ? "1px solid #c9a96e" : "1px solid transparent",
  });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, width: "100%", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: pick("0 18px", "0 32px", "0 60px"),
      height: pick(64, 80, 110),
      background: "#000",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      boxSizing: "border-box",
      backdropFilter: "blur(12px)",
    }}>
      <div onClick={() => setPage("home")} style={{ cursor: "pointer", flexShrink: 0, marginTop: pick(0, 10, 20) }}>
        <img src={logo} alt="AL Hamid Guest House" style={{ height: pick(56, 90, 140), width: "auto", objectFit: "contain", display: "block" }} />
      </div>

      {!isMobile && (
        <ul style={{ display: "flex", gap: pick(0, 28, 44), listStyle: "none", margin: 0, padding: 0, position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
          {["Home", "Rooms", "Services", "About"].map(item => (
            <li key={item}>
              <a href="#" onClick={e => { e.preventDefault(); setPage(item.toLowerCase()); }} style={linkStyle(item)}>{item}</a>
            </li>
          ))}
        </ul>
      )}

      {!isMobile && (
        <button onClick={() => setPage("rooms")} style={{
          background: "#c9a96e", border: "none", color: "#1a1205",
          padding: pick("8px 16px", "10px 22px", "11px 28px"), fontSize: 10, letterSpacing: 3,
          textTransform: "uppercase", cursor: "pointer", fontWeight: 700, flexShrink: 0,
        }}>{pick("Book", "Book", "Book Now")}</button>
      )}

      {isMobile && (
        <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 6 }}>
          <span style={{ width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ width: 22, height: 2, background: "#fff", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      )}

      {isMobile && menuOpen && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "#000", borderBottom: "1px solid rgba(255,255,255,0.06)", zIndex: 300 }}>
          {["Home", "Rooms", "Services", "About"].map(item => (
            <a key={item} href="#" onClick={e => { e.preventDefault(); setPage(item.toLowerCase()); }}
              style={{ display: "block", padding: "15px 20px", color: page === item.toLowerCase() ? "#c9a96e" : "#fff", textDecoration: "none", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              {item}
            </a>
          ))}
          <div style={{ padding: "14px 20px 18px" }}>
            <button onClick={() => setPage("rooms")} style={{ width: "100%", background: "#c9a96e", border: "none", color: "#1a1205", padding: 13, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }}>Book Now</button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ── ANIMATED ROOM CARD ──
function RoomCard({ room, onClick }) {
  const [hovered, setHovered] = useState(false);
  const { pick } = useBreakpoint();
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden", cursor: "pointer", height: pick(280, 340, 420),
        transform: hovered ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered ? "0 30px 80px rgba(201,169,110,0.25)" : "0 4px 20px rgba(0,0,0,0.4)",
        transition: "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.5s",
      }}>
      <img src={room.image} alt={room.name} style={{
        width: "100%", height: "100%", objectFit: "cover",
        transform: hovered ? "scale(1.08)" : "scale(1)",
        transition: "transform 0.6s ease",
      }} />
      {/* Gradient overlay */}
      <div style={{ position: "absolute", inset: 0, background: hovered ? "linear-gradient(to top, rgba(0,0,0,0.92), rgba(0,0,0,0.15))" : "linear-gradient(to top, rgba(0,0,0,0.80), rgba(0,0,0,0.05))", transition: "background 0.4s" }} />

      {/* Gold border animation on hover */}
      <div style={{ position: "absolute", inset: 0, border: hovered ? "1px solid rgba(201,169,110,0.5)" : "1px solid transparent", transition: "border 0.4s", pointerEvents: "none" }} />

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: pick("18px 18px 22px", "24px 24px 28px", "30px 30px 34px") }}>
        <p style={{ fontSize: 10, letterSpacing: 3, color: "#c9a96e", textTransform: "uppercase", marginBottom: 8 }}>{room.type}</p>
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(24, 28, 32), fontWeight: 300, color: "#fff", marginBottom: 10 }}>{room.name}</h2>

        {/* Extra details slide up on hover */}
        <div style={{ overflow: "hidden", maxHeight: hovered ? 80 : 0, transition: "max-height 0.4s ease", marginBottom: hovered ? 14 : 0 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: "0 0 10px" }}>{room.beds} · {room.guests} · {room.size}</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, color: "#c9a96e" }}>{room.price}</span>
          <button style={{
            background: hovered ? "#c9a96e" : "transparent",
            color: hovered ? "#1a1205" : "#c9a96e",
            border: "1px solid #c9a96e", padding: "9px 22px", fontSize: 10, letterSpacing: 2,
            textTransform: "uppercase", fontWeight: 700, cursor: "pointer",
            transition: "all 0.3s",
          }}>View Room</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage]               = useState("home");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { pick } = useBreakpoint();
  const navH = pick(64, 80, 110);
  const pad = pick("40px 16px", "56px 32px", "90px 60px");
  const padSm = pick("32px 16px", "48px 32px", "70px 60px");
  const grid3 = pick("1fr", "repeat(2,1fr)", "repeat(3,1fr)");
  const grid2 = pick("1fr", "repeat(2,1fr)", "repeat(2,1fr)");
  const grid4 = pick("1fr", "repeat(2,1fr)", "repeat(4,1fr)");

  // ────────────────────────────────────────
  // SERVICES PAGE
  // ────────────────────────────────────────
  if (page === "services") return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
      <link href={FONT} rel="stylesheet" />
      <Nav page={page} setPage={setPage} />

      {/* Hero */}
      <div style={{ position: "relative", height: pick("55vh", "65vh", "75vh"), marginTop: navH, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", width: "100%" }}>
        <img src={pic5} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(10,10,10,1))" }} />
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: pick("0 20px", "0 32px", "0") }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ What We Provide ✦</span>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 52, 72), fontWeight: 300, color: "#fff" }}>Our Services</h1>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "20px auto 0" }} />
        </div>
      </div>

      {/* Service cards */}
      <div style={{ textAlign: "center", padding: pick("32px 16px 16px", "48px 32px 24px", "70px 60px 30px") }}>
        <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Everything You Need ✦</span>
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 38, 48), fontWeight: 300, color: "#fff", marginBottom: 12 }}>Facilities & Services</h2>
        <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: grid3, gap: pick(14, 18, 20), padding: pick("16px 16px 40px", "24px 32px 50px", "30px 60px 70px") }}>
        {[
          { icon: "📶", title: "Free High-Speed WiFi",    text: "Fast internet in every room and common area. Stay connected for work or leisure throughout your stay." },
          { icon: "🛏", title: "Premium Room Comfort",    text: "Fresh bedsheets daily, AC, private bathrooms with hot water, ceiling fans, and mood LED lighting." },
          { icon: "🍳", title: "Breakfast & Tea Service", text: "Start every morning with a freshly prepared breakfast and unlimited tea or coffee service." },
          { icon: "🧹", title: "Daily Housekeeping",      text: "Rooms are cleaned and fresh towels provided daily. Full laundry service also available." },
          { icon: "🛎", title: "24/7 Guest Support",      text: "Our front desk is open all night. We help with taxi booking, local info, and airport pickup." },
          { icon: "🔒", title: "Safety & Security",       text: "CCTV cameras, secure parking, fire safety equipment, and secure door locks in every room." },
          { icon: "🚗", title: "Free Parking",            text: "Spacious and secure parking area available for all guests at no extra charge." },
          { icon: "📺", title: "Entertainment",           text: "Flat-screen TV in every room with local and international channels for your entertainment." },
          { icon: "❄️", title: "Air Conditioning",        text: "Individual AC units in every room so you can set your perfect temperature any time." },
        ].map((card, i) => (
          <div key={i}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.35)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(201,169,110,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.12)"; e.currentTarget.style.boxShadow = "none"; }}
            style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.12)", padding: "36px 28px", transition: "all 0.4s ease" }}>
            <div style={{ fontSize: 40, marginBottom: 18 }}>{card.icon}</div>
            <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, color: "#c9a96e", marginBottom: 12 }}>{card.title}</div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.9 }}>{card.text}</p>
          </div>
        ))}
      </div>

      {/* Photo + text */}
      <div style={{ padding: pad, display: "flex", flexDirection: pick("column", "row", "row"), alignItems: "center", gap: pick(32, 50, 70), background: "#0d0d0d", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 300), width: "100%" }}>
          <img src={pic3} alt="Facilities"
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 30px 80px rgba(201,169,110,0.2)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
            style={{ width: "100%", height: pick(260, 340, 420), objectFit: "cover", transition: "all 0.5s ease" }} />
        </div>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 300), width: "100%" }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Complete Comfort ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(30, 38, 46), fontWeight: 300, color: "#fff", lineHeight: 1.2, marginBottom: 24 }}>Everything Ready<br />For Your Stay</h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 2, marginBottom: 24 }}>We have carefully designed every room at AL Hamid Guest House to ensure maximum comfort and convenience for all our guests.</p>
          <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "1fr 1fr", "1fr 1fr"), gap: 12 }}>
            {["Free Wi-Fi", "Comfortable Rooms", "Breakfast Service", "Free Parking", "24-Hour Reception", "Laundry Service", "Airport Pickup", "Security System"].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "rgba(255,255,255,0.65)" }}>
                <div style={{ width: 6, height: 6, background: "#c9a96e", borderRadius: "50%", flexShrink: 0 }} />{f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking */}
      <BookingCounter />

      {/* Footer */}
      <Footer setPage={setPage} />
    </div>
  );

  // ────────────────────────────────────────
  // ABOUT PAGE
  // ────────────────────────────────────────
  if (page === "about") return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
      <link href={FONT} rel="stylesheet" />
      <Nav page={page} setPage={setPage} />

      {/* Hero */}
      <div style={{ position: "relative", height: pick("55vh", "65vh", "75vh"), marginTop: navH, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", width: "100%" }}>
        <img src={pic1} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(10,10,10,1))" }} />
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: pick("0 20px", "0 32px", "0") }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Our Story ✦</span>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 56, 80), fontWeight: 300, color: "#fff" }}>About AL Hamid</h1>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "20px auto 0" }} />
        </div>
      </div>

      {/* Quote */}
      <div style={{ padding: pad, textAlign: "center" }}>
        <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(16, 20, 24), fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,0.75)", lineHeight: 1.9, maxWidth: 800, margin: "0 auto" }}>
          "AL Hamid Guest House is a comfortable and peaceful place for travelers who want a relaxing stay. We provide clean rooms, friendly service, and a welcoming environment for visitors from all around the world."
        </p>
      </div>

      {/* 3 cards */}
      <div style={{ display: "grid", gridTemplateColumns: grid3, gap: pick(14, 18, 20), padding: pick("0 16px 40px", "0 32px 50px", "0 60px 70px") }}>
        {[
          { icon: "📍", title: "Our Location",  text: "Located in a quiet and beautiful area close to the city center, restaurants, and tourist attractions. Easy access for all guests." },
          { icon: "🏨", title: "Hospitality",   text: "Our friendly staff is always ready to help guests. We believe in providing warm hospitality and making every guest feel at home." },
          { icon: "🎯", title: "Our Mission",   text: "To provide a safe, clean, and affordable place for travelers while delivering excellent service, comfort, and genuine warmth." },
        ].map((card, i) => (
          <div key={i}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-12px)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"; }}
            style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.15)", padding: "40px 32px", transition: "all 0.4s ease" }}>
            <div style={{ fontSize: 36, marginBottom: 20 }}>{card.icon}</div>
            <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 26, fontWeight: 600, color: "#c9a96e", marginBottom: 14 }}>{card.title}</div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.9 }}>{card.text}</p>
          </div>
        ))}
      </div>

      {/* Our Story section */}
      <div style={{ padding: pad, display: "flex", flexDirection: pick("column", "row", "row"), alignItems: "center", gap: pick(32, 60, 80), background: "#0d0d0d", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 300), width: "100%" }}>
          <img src={pic4} alt="Our Story" style={{ width: "100%", height: pick(260, 340, 420), objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 300), width: "100%" }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Our Story ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(30, 38, 46), fontWeight: 300, color: "#fff", marginBottom: 24, lineHeight: 1.2 }}>Established With<br />Love & Purpose</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2.1, marginBottom: 16 }}>AL Hamid Guest House was founded with a single dream — to give every traveler a home away from home. A place where warmth, cleanliness, and genuine care come together naturally.</p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2.1, marginBottom: 16 }}>Every room is designed with the guest in mind. Every smile from our staff is genuine. We are not just a place to sleep — we are a family that welcomes you.</p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2.1 }}>Over 15 years of service and 5,000+ happy guests later, our mission remains the same: make every stay unforgettable.</p>
        </div>
      </div>

      {/* Facilities list */}
      <div style={{ padding: padSm, background: "#0f0f0f" }}>
        <div style={{ textAlign: "center", marginBottom: pick(32, 40, 50) }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ What We Offer ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 38, 48), fontWeight: 300, color: "#fff", marginBottom: 12 }}>Rooms & Facilities</h2>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: grid3, gap: 14 }}>
          {["Comfortable Rooms", "Free Wi-Fi", "Clean Bathrooms", "Air Conditioning", "Breakfast Service", "Parking Space", "Daily Housekeeping", "24/7 Concierge", "Security & Safety", "Purple LED Mood Lights", "Sofa Seating", "Flat Screen TV"].map((f, i) => (
            <div key={i}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; e.currentTarget.style.transform = "translateX(8px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateX(0)"; }}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 22px", border: "1px solid rgba(255,255,255,0.06)", background: "#141414", transition: "all 0.3s" }}>
              <div style={{ width: 7, height: 7, background: "#c9a96e", borderRadius: "50%", flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", letterSpacing: 0.5 }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: grid4, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {[{ num: "15+", label: "Years of Service" }, { num: "5K+", label: "Happy Guests" }, { num: "4.9★", label: "Average Rating" }, { num: "24/7", label: "Support" }].map((s, i) => (
          <div key={i} style={{ padding: pick("24px 16px", "32px 20px", "44px"), textAlign: "center", borderRight: pick(i % 2 === 0 ? "1px solid rgba(255,255,255,0.06)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none"), borderBottom: pick(i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none", "none", "none") }}>
            <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 42, 52), fontWeight: 300, color: "#c9a96e", display: "block" }}>{s.num}</span>
            <span style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Booking */}
      <BookingCounter />
      <Footer setPage={setPage} />
    </div>
  );

  // ────────────────────────────────────────
  // ROOM DETAIL PAGE
  // ────────────────────────────────────────
  if (page === "roomDetail" && selectedRoom) return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
      <link href={FONT} rel="stylesheet" />
      <Nav page="rooms" setPage={setPage} />
      <div style={{ position: "relative", height: pick("45vh", "52vh", "60vh"), marginTop: navH, overflow: "hidden", width: "100%" }}>
        <img src={selectedRoom.image} alt={selectedRoom.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(10,10,10,1))" }} />
        <div style={{ position: "absolute", bottom: pick(24, 32, 40), left: pick(20, 40, 60), right: pick(20, 40, "auto") }}>
          <p style={{ fontSize: 11, letterSpacing: 4, color: "#c9a96e", textTransform: "uppercase", marginBottom: 10 }}>{selectedRoom.type}</p>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 44, 60), fontWeight: 300, color: "#fff" }}>{selectedRoom.name}</h1>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: pick("column", "column", "row"), gap: pick(32, 40, 60), padding: pad, flexWrap: "wrap" }}>
        <div style={{ flex: 2, minWidth: pick("100%", 280, 300), width: "100%" }}>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2, marginBottom: pick(28, 32, 40) }}>{selectedRoom.desc}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: pick(24, 32, 40), marginBottom: pick(28, 32, 40) }}>
            {[{ label: "Beds", val: selectedRoom.beds }, { label: "Guests", val: selectedRoom.guests }, { label: "Size", val: selectedRoom.size }].map((s, i) => (
              <div key={i}>
                <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#c9a96e", marginBottom: 6 }}>{s.label}</p>
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, color: "#fff" }}>{s.val}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {selectedRoom.features.map((f, i) => (
              <span key={i} style={{ border: "1px solid rgba(201,169,110,0.4)", color: "rgba(255,255,255,0.7)", padding: "8px 18px", fontSize: 11 }}>{f}</span>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 280), width: "100%", background: "#141414", padding: pick(24, 32, 40), border: "1px solid rgba(255,255,255,0.08)" }}>
          <RoomBookingPanel room={selectedRoom} />
        </div>
      </div>
      <Footer setPage={setPage} />
    </div>
  );

  // ────────────────────────────────────────
  // ROOMS PAGE
  // ────────────────────────────────────────
  if (page === "rooms") return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
      <link href={FONT} rel="stylesheet" />
      <Nav page={page} setPage={setPage} />

      {/* Hero */}
      <div style={{ position: "relative", height: pick("55vh", "65vh", "75vh"), marginTop: navH, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", width: "100%" }}>
        <img src={pic3} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(10,10,10,1))" }} />
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: pick("0 20px", "0 32px", "0") }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Choose Your Stay ✦</span>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 52, 70), fontWeight: 300, color: "#fff" }}>Our Rooms</h1>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "20px auto 0" }} />
        </div>
      </div>

      {/* Animated room cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: grid2, gap: pick(12, 14, 16), padding: pick("32px 16px", "40px 32px", "50px 40px") }}>
        {rooms.map(room => (
          <RoomCard key={room.id} room={room} onClick={() => { setSelectedRoom(room); setPage("roomDetail"); }} />
        ))}
      </div>

      <BookingCounter />
      <Footer setPage={setPage} />
    </div>
  );

  // ────────────────────────────────────────
  // HOME PAGE
  // ────────────────────────────────────────
  return (
    <div style={{ fontFamily: "Montserrat, sans-serif", background: "#0a0a0a", color: "#fff", width: "100%", overflowX: "hidden", boxSizing: "border-box" }}>
      <link href={FONT} rel="stylesheet" />
      <Nav page="home" setPage={setPage} />

      {/* HERO */}
      <div style={{ position: "relative", width: "100%", height: pick("100svh", "100vh", "100vh"), minHeight: pick(520, 600, "auto"), display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: pick(100, 88, 88) }}>
        <img src={pic2} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: pick("80px 20px 0", "60px 32px 0", "0 20px") }}>
          
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(38, 62, 90), fontWeight: 300, lineHeight: 1.05, color: "#fff", marginBottom: 16 }}>
            Where <em style={{ color: "#e8d5b0" }}>Comfort</em><br />Meets Elegance
          </h1>
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(16, 20, 26), fontStyle: "italic", color: "rgba(255,255,255,0.7)", marginBottom: pick(32, 40, 52) }}>A sanctuary of warmth, beauty & unforgettable stays</p>
         
        </div>
        {/* Stats */}
        <div className="hero-stats">
          {[{ num: "4", label: "Room Types" }, { num: "4.9★", label: "Guest Rating" }, { num: "15+", label: "Years of Service" }, { num: "24/7", label: "Concierge" }].map((s, i) => (
            <div key={i} className="hero-stats__item">
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 28, fontWeight: 600, color: "#c9a96e", lineHeight: 1.2 }}>{s.num}</div>
              <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginTop: 6, lineHeight: 1.3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK BOOKING */}
      <div className="booking-bar">
        <div className="booking-bar__grid">
          {[{ label: "Check In", type: "date" }, { label: "Check Out", type: "date" }].map((f, i) => (
            <div key={i} className="booking-bar__field">
              <label className="booking-bar__label">{f.label}</label>
              <input type={f.type} className="date-input booking-bar__control" />
            </div>
          ))}
          <div className="booking-bar__field">
            <label className="booking-bar__label">Guests</label>
            <select className="booking-bar__control">
              {["1 Guest","2 Guests","3 Guests","4 Guests"].map(o => <option key={o} style={{ background: "#111" }}>{o}</option>)}
            </select>
          </div>
          <button type="button" onClick={() => setPage("rooms")} className="booking-bar__btn">Check Availability</button>
        </div>
      </div>

      {/* WELCOME */}
      <div style={{ padding: pad, display: "flex", flexDirection: pick("column", "column", "row"), alignItems: "center", gap: pick(40, 60, 90), flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 300), width: "100%" }}>
          <div style={{ position: "relative", marginBottom: pick(48, 40, 0) }}>
            <img src={pic1} alt="AL Hamid Room" style={{ width: "100%", height: pick(280, 400, 520), objectFit: "cover" }} />
            <div style={{ position: "absolute", bottom: pick(-20, -28, -32), right: pick(0, -20, -32), background: "#c9a96e", padding: pick("20px 24px", "24px 28px", "28px 32px"), textAlign: "center" }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 38, 44), fontWeight: 300, color: "#1a1205" }}>15+</div>
              <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#1a1205" }}>Years of Service</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: pick("100%", 280, 300), width: "100%", paddingBottom: pick(0, 16, 32) }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 20 }}>✦ Welcome to AL Hamid ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 44, 56), fontWeight: 300, color: "#fff", lineHeight: 1.15, marginBottom: 30 }}>A Place That<br />Feels Like <em>Home</em></h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2.2, marginBottom: 20 }}>AL Hamid Guest House was built on a simple belief — every guest deserves to feel welcomed, valued, and truly comfortable. Since our founding, we have opened our doors to thousands of travelers, families, and business guests.</p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2.2, marginBottom: 36 }}>Our staff treats every guest like a member of the family. From the moment you arrive to the moment you leave, we are here for you — always with a warm smile.</p>
          <button onClick={() => setPage("about")} style={{ background: "transparent", border: "1px solid rgba(201,169,110,0.6)", color: "#c9a96e", padding: "14px 36px", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", cursor: "pointer" }}>Our Story →</button>
        </div>
      </div>

      {/* ROOMS PREVIEW — animated cards */}
      <div style={{ padding: pick("0 16px 50px", "0 32px 60px", "0 40px 80px") }}>
        <div style={{ textAlign: "center", marginBottom: pick(32, 40, 50) }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Choose Your Stay ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(30, 40, 52), fontWeight: 300, color: "#fff", marginBottom: 12 }}>Our Rooms</h2>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: grid2, gap: pick(12, 14, 16), marginBottom: pick(28, 32, 40) }}>
          {rooms.map(room => (
            <RoomCard key={room.id} room={room} onClick={() => { setSelectedRoom(room); setPage("roomDetail"); }} />
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <button onClick={() => setPage("rooms")} style={{ background: "#c9a96e", color: "#1a1205", border: "none", padding: "16px 52px", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>View All Rooms</button>
        </div>
      </div>

      {/* WHY AL HAMID */}
      <div style={{ background: "#0f0f0f", padding: pad }}>
        <div style={{ textAlign: "center", marginBottom: pick(36, 48, 60) }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Why Guests Love Us ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(30, 40, 52), fontWeight: 300, color: "#fff", marginBottom: 12 }}>The AL HAMID Difference</h2>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: grid4, gap: pick(14, 18, 20) }}>
          {[
            { icon: "🤝", title: "Personal Welcome",     text: "Every guest is greeted by name and shown to their room personally by our staff." },
            { icon: "🍽",  title: "Home-Cooked Meals",   text: "Fresh homemade breakfast every morning — made with care like your own kitchen." },
            { icon: "🌙", title: "Peaceful Nights",      text: "Quiet rooms, mood LED lighting, and soft bedding for the best sleep of your life." },
            { icon: "📍", title: "Local Knowledge",      text: "Our team shares the best local spots, hidden restaurants, and must-see places." },
          ].map((c, i) => (
            <div key={i}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.1)"; }}
              style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.1)", padding: "36px 28px", textAlign: "center", transition: "all 0.3s ease" }}>
              <div style={{ fontSize: 36, marginBottom: 20 }}>{c.icon}</div>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, color: "#c9a96e", marginBottom: 14 }}>{c.title}</div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.9 }}>{c.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{ padding: pad }}>
        <div style={{ textAlign: "center", marginBottom: pick(36, 48, 60) }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>✦ Guest Words ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(30, 40, 52), fontWeight: 300, color: "#fff", marginBottom: 12 }}>What Our Guests Say</h2>
          <div style={{ width: 60, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: grid3, gap: pick(16, 20, 24) }}>
          {[
            { name: "Sarah M.",  country: "United Kingdom", rating: "★★★★★", text: "AL Hamid Guest House felt like a home away from home. The staff remembered my name, the breakfast was delicious, and my room was spotless. I will absolutely return." },
            { name: "Tariq A.", country: "Saudi Arabia",    rating: "★★★★★", text: "I have stayed in many hotels but AL Hamid's warmth and personal touch is unmatched. The owner personally checked in on my comfort every day. Truly exceptional." },
            { name: "Emily R.", country: "Australia",       rating: "★★★★★", text: "Arrived tired from a long flight and the team at AL Hamid had everything ready for me. Peaceful room, perfect breakfast, friendly faces. Highly recommended!" },
          ].map((t, i) => (
            <div key={i} style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", padding: "36px 32px" }}>
              <div style={{ color: "#c9a96e", fontSize: 18, marginBottom: 16 }}>{t.rating}</div>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 17, fontStyle: "italic", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, marginBottom: 24 }}>"{t.text}"</p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20 }}>
                <div style={{ fontSize: 13, color: "#fff", fontWeight: 500 }}>{t.name}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 1, marginTop: 4 }}>{t.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PHOTO GALLERY — each image individually animated */}
      <div style={{ padding: "0 0 0 0" }}>
        <div style={{ textAlign: "center", padding: pick("28px 16px 24px", "32px 32px 28px", "40px 60px 36px") }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 12 }}>✦ Room Gallery ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 36, 46), fontWeight: 300, color: "#fff" }}>Real Rooms, Real Comfort</h2>
        </div>
        <div className="photo-gallery" style={{ display: "grid", gridTemplateColumns: pick("repeat(2,1fr)", "repeat(3,1fr)", "repeat(5,1fr)"), gap: 3, height: pick("auto", 240, 280) }}>
          {[pic1, pic2, pic3, pic4, pic5].map((src, i) => (
            <div key={i} className="photo-gallery__item" style={{ overflow: "hidden", position: "relative", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.querySelector("img").style.transform = "scale(1.12)"; e.currentTarget.querySelector(".overlay").style.opacity = "0"; }}
              onMouseLeave={e => { e.currentTarget.querySelector("img").style.transform = "scale(1)"; e.currentTarget.querySelector(".overlay").style.opacity = "1"; }}>
              <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease", display: "block" }} />
              <div className="overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.28)", transition: "opacity 0.4s" }} />
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING COUNTER */}
      <BookingCounter />

      {/* CONTACT */}
      <div className="contact-section" style={{ background: "#0d0d0d", padding: pick("40px 0 0", "56px 32px", "90px 60px"), display: "flex", flexDirection: pick("column", "column", "row"), alignItems: "stretch", gap: pick(0, 40, 80), flexWrap: "nowrap", width: "100%", boxSizing: "border-box" }}>
        <div style={{ flex: 1, minWidth: 0, width: "100%", maxWidth: "100%", padding: pick("0 16px 32px", "0", "0"), boxSizing: "border-box" }}>
          <span style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 20 }}>✦ Get In Touch ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(30, 40, 52), fontWeight: 300, color: "#fff", lineHeight: 1.2, marginBottom: 28 }}>We Are Here<br />For You — Always</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 2, marginBottom: 36 }}>Whether you have a question, need help with a special request, or simply want to say hello — our team is always ready.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[{ icon: "📞", label: "Phone", val: "+92 3311345220" }, { icon: "📧", label: "Email", val: "info@alhamidguesthouse.com" }, { icon: "📍", label: "Address", val: "G9 , Islamabad, Pakistan" }].map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, minWidth: 0 }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{c.icon}</span>
                <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                  <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#c9a96e", marginBottom: 3 }}>{c.label}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="contact-form" style={{ flex: 1, minWidth: 0, width: "100%", maxWidth: "100%", background: "#141414", border: pick("none", "1px solid rgba(255,255,255,0.07)", "1px solid rgba(255,255,255,0.07)"), borderTop: pick("1px solid rgba(255,255,255,0.07)", "1px solid rgba(255,255,255,0.07)", "1px solid rgba(255,255,255,0.07)"), padding: pick("28px 16px 32px", "36px", "48px"), boxSizing: "border-box" }}>
          <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(26, 28, 32), fontWeight: 300, color: "#fff", marginBottom: pick(24, 28, 32) }}>Send Us a Message</h3>
          {[{ label: "Your Name", placeholder: "Ahmad Ali", type: "text" }, { label: "Email Address", placeholder: "you@example.com", type: "email" }].map((f, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} style={{ width: "100%", maxWidth: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 16px", fontSize: 13, outline: "none", boxSizing: "border-box", display: "block" }} />
            </div>
          ))}
          <div style={{ marginBottom: 28 }}>
            <label style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>Message</label>
            <textarea rows={4} placeholder="How can we help you?" style={{ width: "100%", maxWidth: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 16px", fontSize: 13, outline: "none", resize: "vertical", boxSizing: "border-box", display: "block" }} />
          </div>
          <button style={{ width: "100%", maxWidth: "100%", background: "#c9a96e", color: "#1a1205", border: "none", padding: "16px", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: "pointer", boxSizing: "border-box", display: "block" }}>Send Message</button>
        </div>
      </div>

      <Footer setPage={setPage} />
    </div>
  );
}

// ── SHARED FOOTER ──
function Footer({ setPage }) {
  const { pick } = useBreakpoint();
  return (
 <div style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.05)", padding: pick("28px 18px", "36px 32px", "44px 60px"), display: "flex", alignItems: "center", justifyContent: pick("center", "space-between", "space-between"), flexDirection: pick("column", "row", "row"), flexWrap: "wrap", gap: 20, textAlign: pick("center", "left", "left") }}>
  <div>
    <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(22, 26, 28), color: "#c9a96e", marginBottom: 4 }}>AL HAMID Guest House</div>
    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>Peace, Comfort & Warm Hospitality</div>
  </div>
  
  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>© 2025 AL HAMID Guest House. All rights reserved.</div>
</div>
  );
}
