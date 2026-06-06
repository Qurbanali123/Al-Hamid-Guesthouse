import { useState, useEffect } from "react";

const rooms = [
  {
    id: 1,
    name: "Standard Room",
    type: "Cozy & Comfortable",
    price: "$80 / night",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    beds: "1 King Bed",
    guests: "2 Guests",
    size: "25 m²",
    desc: "A warm and cozy room perfect for solo travelers or couples.",
    features: ["Free WiFi", "Air Conditioning", "TV", "Private Bathroom"],
  },
  {
    id: 2,
    name: "Deluxe Room",
    type: "Spacious & Stylish",
    price: "$130 / night",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    beds: "1 King Bed",
    guests: "2 Guests",
    size: "35 m²",
    desc: "A stylish and spacious room with premium furnishings and a beautiful view.",
    features: ["Free WiFi", "Air Conditioning", "Smart TV", "Mini Bar", "Balcony"],
  },
  {
    id: 3,
    name: "Family Suite",
    type: "Perfect for Families",
    price: "$200 / night",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80",
    beds: "2 Queen Beds",
    guests: "4 Guests",
    size: "55 m²",
    desc: "A large suite designed for families with two bedrooms and a living area.",
    features: ["Free WiFi", "Kitchenette", "Living Room", "2 Bathrooms"],
  },
  {
    id: 4,
    name: "Presidential Suite",
    type: "Ultimate Luxury",
    price: "$350 / night",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    beds: "1 King Bed + Sofa",
    guests: "3 Guests",
    size: "80 m²",
    desc: "The finest room with a private jacuzzi, butler service and breathtaking views.",
    features: ["Butler Service", "Jacuzzi", "Private Bar", "Panoramic View"],
  },
];

const FONT =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=Montserrat:wght@300;400;500;600&display=swap";

/* =========================
   STEP 1 — BREAKPOINT HOOK
   (this was missing — now added)
========================= */
function useBreakpoint() {
  const get = () => {
    const w = window.innerWidth;
    if (w <= 768) return "mobile";
    if (w <= 900) return "tablet";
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
    isMobile:  bp === "mobile",
    isTablet:  bp === "tablet",
    isDesktop: bp === "desktop",
    isSmall:   bp !== "desktop",
    // pick(mobile, tablet, desktop) — shorthand helper
    pick: (m, t, d) => bp === "mobile" ? m : bp === "tablet" ? t : d,
  };
}

/* =========================
   STEP 2 — r() HELPER
========================= */
function r(mobile, tablet, desktop, bp) {
  if (bp === "mobile") return mobile;
  if (bp === "tablet") return tablet;
  return desktop;
}

/* =========================
   APP
========================= */
export default function App() {
  const [page, setPage] = useState("home");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // STEP 3 — use the hook
  const { bp, isMobile, isTablet, isDesktop, isSmall, pick } = useBreakpoint();

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflowX = "hidden";
    const style = document.createElement("style");
    style.id = "date-input-styles";
    style.textContent = `input[type="date"], input.date-input { color-scheme: dark; } input[type="date"]::-webkit-calendar-picker-indicator, input.date-input::-webkit-calendar-picker-indicator { cursor: pointer; opacity: 1; filter: invert(1) brightness(2); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'/%3E%3Cline x1='16' y1='2' x2='16' y2='6'/%3E%3Cline x1='8' y1='2' x2='8' y2='6'/%3E%3Cline x1='3' y1='10' x2='21' y2='10'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: center; background-size: 16px; width: 20px; height: 20px; }`;
    if (!document.getElementById("date-input-styles")) document.head.appendChild(style);
    return () => { document.body.style.overflowX = "auto"; };
  }, []);

  useEffect(() => { setMenuOpen(false); }, [page]);

  const go = (p) => setPage(p);

  const container = { width: "100%", maxWidth: 1400, margin: "0 auto" };

  /* =========================
     NAVBAR
  ========================= */
  const NAV = (
    <nav style={{
      position: "fixed", top: 0, left: 0, width: "100%", zIndex: 999,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: pick("14px 18px", "18px 32px", "24px 60px"),
      background: "#000",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      boxSizing: "border-box",
      backdropFilter: "blur(10px)",
    }}>
      <div onClick={() => go("home")} style={{
        fontFamily: "Cormorant Garamond, serif",
        fontSize: pick(18, 22, 26),
        fontWeight: 600, color: "#fff", letterSpacing: 2,
        cursor: "pointer", textTransform: "uppercase", whiteSpace: "nowrap",
      }}>
        The <span style={{ color: "#c9a96e" }}>Serenity</span> House
      </div>

      {/* Tablet + Desktop links */}
      {!isMobile && (
        <ul style={{ display: "flex", gap: pick(0, 18, 36), listStyle: "none", padding: 0, margin: 0 }}>
          {["Home", "Rooms", "Services", "About"].map((item) => (
            <li key={item}>
              <a href="#" onClick={(e) => { e.preventDefault(); go(item.toLowerCase()); }}
                style={{
                  color: page === item.toLowerCase() ? "#c9a96e" : "#fff",
                  textDecoration: "none",
                  fontSize: pick(10, 10, 12),
                  letterSpacing: 2, textTransform: "uppercase",
                }}>
                {item}
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Tablet + Desktop Book Now */}
      {!isMobile && (
        <button onClick={() => go("rooms")} style={{
          background: "#c9a96e", color: "#111", border: "none",
          padding: pick("10px 18px", "10px 22px", "12px 30px"),
          cursor: "pointer", fontSize: 11, letterSpacing: 2,
          textTransform: "uppercase", minHeight: 44, transition: "all 0.3s ease",
        }}>
          {isTablet ? "Book" : "Book Now"}
        </button>
      )}

      {/* Mobile hamburger */}
      {isMobile && (
        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: "6px" }}>
          <span style={{ width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ width: 22, height: 2, background: "#fff", display: "block", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      )}

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "#111", zIndex: 300 }}>
          {["Home", "Rooms", "Services", "About"].map((item) => (
            <a key={item} href="#" onClick={(e) => { e.preventDefault(); go(item.toLowerCase()); }}
              style={{
                display: "block", padding: "16px 20px", color: "#fff",
                textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.06)",
                letterSpacing: 2, textTransform: "uppercase", fontSize: 12,
              }}>
              {item}
            </a>
          ))}
          <div style={{ padding: "14px 20px 18px" }}>
            <button onClick={() => go("rooms")} style={{
              width: "100%", background: "#c9a96e", border: "none",
              color: "#111", padding: "14px", fontSize: 11, letterSpacing: 2,
              textTransform: "uppercase", cursor: "pointer", fontWeight: 700,
            }}>
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  /* =========================
     ROOMS PAGE
  ========================= */
  if (page === "rooms") {
    return (
      <div style={{ width: "100%", overflowX: "hidden", background: "#0a0a0a", minHeight: "100dvh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        <div style={{ ...container }}>
          <div style={{ textAlign: "center", padding: pick("90px 20px 40px", "110px 30px 50px", "130px 40px 60px") }}>
            <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 14 }}>✦ Choose Your Stay ✦</span>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 52, 74), fontWeight: 300, marginBottom: 10 }}>Our Rooms</h1>
            <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "0 auto" }} />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: pick("1fr", "repeat(2,minmax(0,1fr))", "repeat(2,minmax(0,1fr))"),
            gap: r(14, 18, 20, bp),
            padding: pick("0 16px 40px", "0 30px 50px", "0 40px 60px"),
          }}>
            {rooms.map((room) => (
              <div key={room.id} style={{ background: "#141414", overflow: "hidden", cursor: "pointer", transition: "all 0.3s ease" }}
                onClick={() => { setSelectedRoom(room); go("roomDetail"); }}>
                <img src={room.image} alt={room.name} style={{
                  width: "100%", height: pick(240, 320, 420),
                  objectFit: "cover", display: "block", maxWidth: "100%",
                }} />
                <div style={{ padding: pick(18, 22, 30) }}>
                  <p style={{ fontSize: 10, letterSpacing: 2, color: "#c9a96e", textTransform: "uppercase", margin: "0 0 8px" }}>{room.type}</p>
                  <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(24, 28, 34), fontWeight: 300, marginBottom: 10 }}>{room.name}</h2>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                    <span style={{ color: "#c9a96e", fontSize: pick(18, 20, 24), fontFamily: "Cormorant Garamond, serif" }}>{room.price}</span>
                    <button style={{ background: "#c9a96e", border: "none", color: "#111", padding: "10px 20px", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer" }}>
                      View Room
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* =========================
     ROOM DETAIL PAGE
  ========================= */
  if (page === "roomDetail" && selectedRoom) {
    return (
      <div style={{ width: "100%", overflowX: "hidden", background: "#0a0a0a", minHeight: "100dvh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        <div style={{ paddingTop: pick(70, 90, 100) }}>
          <img src={selectedRoom.image} alt={selectedRoom.name} style={{
            width: "100%", height: pick(260, 400, 520),
            objectFit: "cover", display: "block", maxWidth: "100%",
          }} />

          <div style={{
            ...container,
            padding: pick("30px 16px", "40px 30px", "60px 40px"),
            display: "flex",
            flexDirection: pick("column", "row", "row"),
            gap: pick(30, 40, 60),
            boxSizing: "border-box",
          }}>
            {/* Info */}
            <div style={{ flex: 1 }}>
              <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(34, 50, 72), fontWeight: 300, marginBottom: 20 }}>
                {selectedRoom.name}
              </h1>
              <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 2, fontSize: pick(13, 14, 15) }}>{selectedRoom.desc}</p>
              <div style={{ display: "flex", gap: r(14, 20, 24, bp), flexWrap: "wrap", marginTop: 24 }}>
                {[{ label: "Beds", val: selectedRoom.beds }, { label: "Guests", val: selectedRoom.guests }, { label: "Size", val: selectedRoom.size }].map((s, i) => (
                  <div key={i}>
                    <p style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#c9a96e", marginBottom: 6 }}>{s.label}</p>
                    <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, color: "#fff", margin: 0 }}>{s.val}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
                {selectedRoom.features.map((f, i) => (
                  <span key={i} style={{ border: "1px solid rgba(201,169,110,0.4)", padding: "10px 16px", fontSize: 12 }}>{f}</span>
                ))}
              </div>
            </div>

            {/* Booking Box */}
            <div style={{
              background: "#141414", padding: pick(20, 28, 40),
              width: pick("100%", "320px", "420px"),
              maxWidth: "100%", boxSizing: "border-box", flexShrink: 0,
            }}>
              <h2 style={{ color: "#c9a96e", fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 38, 46), marginTop: 0 }}>
                {selectedRoom.price}
              </h2>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 24 }}>per night, taxes included</p>
              {["Check In", "Check Out"].map((label, i) => (
                <div key={i}>
                  <label style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>{label}</label>
                  <input type="date" className="date-input" style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 14px", marginBottom: 16, fontSize: 13, outline: "none", boxSizing: "border-box", colorScheme: "dark" }} />
                </div>
              ))}
              <label style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>Guests</label>
              <select style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 14px", marginBottom: 24, fontSize: 13, outline: "none", boxSizing: "border-box" }}>
                <option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option>
              </select>
              <button style={{ width: "100%", background: "#c9a96e", border: "none", color: "#111", padding: "16px", cursor: "pointer", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700 }}>
                Book This Room
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================
     HOME PAGE
  ========================= */
  return (
    <div style={{ width: "100%", overflowX: "hidden", background: "#0a0a0a", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
      <link href={FONT} rel="stylesheet" />
      {NAV}

      {/* HERO */}
      <div style={{ position: "relative", width: "100%", minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.58)" }} />

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: pick("0 20px", "0 40px", "0 60px"), maxWidth: r(340, 600, 900, bp) }}>
          <span style={{ fontSize: pick(9, 10, 11), letterSpacing: 5, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 16 }}>
            ✦ Luxury Guest House ✦
          </span>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(34, 54, 88), fontWeight: 300, lineHeight: 1.1, marginBottom: 20 }}>
            Where <em style={{ color: "#e8d5b0" }}>Comfort</em><br />Meets Elegance
          </h1>
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(15, 20, 28), color: "rgba(255,255,255,0.7)", marginBottom: 40 }}>
            A sanctuary of warmth, beauty & unforgettable stays
          </p>

          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "center", alignItems: "center", gap: 14 }}>
            <button onClick={() => go("rooms")} style={{
              background: "#c9a96e", border: "none", color: "#111",
              padding: pick("16px 20px", "16px 30px", "18px 40px"),
              width: isMobile ? "100%" : "fit-content", maxWidth: "320px",
              fontSize: 11, letterSpacing: 3, textTransform: "uppercase", cursor: "pointer",
            }}>
              Reserve Your Stay
            </button>
            <button onClick={() => go("rooms")} style={{
              background: "transparent", border: "1px solid rgba(255,255,255,0.4)", color: "#fff",
              padding: pick("16px 20px", "16px 30px", "18px 40px"),
              width: isMobile ? "100%" : "fit-content", maxWidth: "320px",
              fontSize: 11, letterSpacing: 3, textTransform: "uppercase", cursor: "pointer",
            }}>
              Explore Rooms
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "rgba(0,0,0,0.82)",
          display: "grid",
          gridTemplateColumns: r("repeat(2,1fr)", "repeat(4,1fr)", "repeat(4,1fr)", bp),, 
        }}>
          {[{ num: "24", label: "Luxury Rooms" }, { num: "4.9★", label: "Guest Rating" }, { num: "15+", label: "Years Service" }, { num: "24/7", label: "Concierge" }].map((s, i) => (
            <div key={i} style={{
              padding: pick("16px 10px", "20px 16px", "24px 20px"),
              textAlign: "center",
              borderRight: r(i % 2 === 0 ? "1px solid rgba(255,255,255,0.08)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none", bp),
              borderBottom: r(i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none", "none", "none", bp),
            }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(22, 26, 28), fontWeight: 600, color: "#c9a96e" }}>{s.num}</div>
              <div style={{ fontSize: pick(8, 9, 10), letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function useBreakpoint() {
  const get = () => {
    const w = window.innerWidth;
    if (w <= 768) return "mobile";   // ← should say 768
    if (w <= 900) return "tablet";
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
    isMobile:  bp === "mobile",
    isTablet:  bp === "tablet",
    isDesktop: bp === "desktop",
    isSmall:   bp !== "desktop",
    pick: (m, t, d) => bp === "mobile" ? m : bp === "tablet" ? t : d,
  };
}
import { useState, useEffect } from "react";

const rooms = [
  { id: 1, name: "Standard Room", type: "Cozy & Comfortable", price: "$80 / night", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", beds: "1 King Bed", guests: "2 Guests", size: "25 m²", desc: "A warm and cozy room perfect for solo travelers or couples.", features: ["Free WiFi", "Air Conditioning", "TV", "Private Bathroom"] },
  { id: 2, name: "Deluxe Room", type: "Spacious & Stylish", price: "$130 / night", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80", beds: "1 King Bed", guests: "2 Guests", size: "35 m²", desc: "A stylish and spacious room with premium furnishings and a beautiful view.", features: ["Free WiFi", "Air Conditioning", "Smart TV", "Mini Bar", "Balcony"] },
  { id: 3, name: "Family Suite", type: "Perfect for Families", price: "$200 / night", image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80", beds: "2 Queen Beds", guests: "4 Guests", size: "55 m²", desc: "A large suite designed for families with two bedrooms and a living area.", features: ["Free WiFi", "Kitchenette", "Living Room", "2 Bathrooms"] },
  { id: 4, name: "Presidential Suite", type: "Ultimate Luxury", price: "$350 / night", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80", beds: "1 King Bed + Sofa", guests: "3 Guests", size: "80 m²", desc: "The finest room with a private jacuzzi, butler service and breathtaking views.", features: ["Butler Service", "Jacuzzi", "Private Bar", "Panoramic View"] },
];

const FONT = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=Montserrat:wght@300;400;500;600&display=swap";

/* ── ANIMATION HOOK ── */
function useAnimateOnScroll() {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .animate-left {
        opacity: 0; transform: translateX(-60px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .animate-right {
        opacity: 0; transform: translateX(60px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .animate-up {
        opacity: 0; transform: translateY(50px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .animate-visible { opacity: 1 !important; transform: translate(0) !important; }
      .delay-1 { transition-delay: 0.1s !important; }
      .delay-2 { transition-delay: 0.2s !important; }
      .delay-3 { transition-delay: 0.3s !important; }
      .delay-4 { transition-delay: 0.4s !important; }
      .delay-5 { transition-delay: 0.5s !important; }
      input[type="date"], input.date-input { color-scheme: dark; }
      input[type="date"]::-webkit-calendar-picker-indicator, input.date-input::-webkit-calendar-picker-indicator {
        cursor: pointer; opacity: 1; filter: invert(1) brightness(2);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'/%3E%3Cline x1='16' y1='2' x2='16' y2='6'/%3E%3Cline x1='8' y1='2' x2='8' y2='6'/%3E%3Cline x1='3' y1='10' x2='21' y2='10'/%3E%3C/svg%3E");
        background-repeat: no-repeat; background-position: center; background-size: 16px; width: 20px; height: 20px;
      }
    `;
    document.head.appendChild(style);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("animate-visible"); }),
      { threshold: 0.15 }
    );
    const observe = () => document.querySelectorAll(".animate-left,.animate-right,.animate-up").forEach((el) => observer.observe(el));
    observe();
    const iv = setInterval(observe, 800);
    return () => { clearInterval(iv); observer.disconnect(); document.head.removeChild(style); };
  }, []);
}

/* ── BREAKPOINT HOOK ── */
function useBreakpoint() {
  const get = () => { const w = window.innerWidth; if (w <= 768) return "mobile"; if (w <= 900) return "tablet"; return "desktop"; };
  const [bp, setBp] = useState(get);
  useEffect(() => { const fn = () => setBp(get()); window.addEventListener("resize", fn); return () => window.removeEventListener("resize", fn); }, []);
  return { bp, isMobile: bp === "mobile", isTablet: bp === "tablet", isDesktop: bp === "desktop", isSmall: bp !== "desktop", pick: (m, t, d) => bp === "mobile" ? m : bp === "tablet" ? t : d };
}

function r(mobile, tablet, desktop, bp) { if (bp === "mobile") return mobile; if (bp === "tablet") return tablet; return desktop; }

/* ── APP ── */
export default function App() {
  const [page, setPage] = useState("home");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { bp, isMobile, isTablet, isDesktop, isSmall, pick } = useBreakpoint();
  useAnimateOnScroll();

  useEffect(() => { document.body.style.margin = "0"; document.body.style.padding = "0"; document.body.style.overflowX = "hidden"; return () => { document.body.style.overflowX = "auto"; }; }, []);
  useEffect(() => { setMenuOpen(false); }, [page]);

  const go = (p) => setPage(p);
  const container = { width: "100%", maxWidth: 1400, margin: "0 auto" };
  const navHeight = isMobile ? 52 : isTablet ? 60 : 80;

  /* ── FLOATING BUTTONS ── */
  const FLOATING = (
    <>
      <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer"
        style={{ position: "fixed", bottom: 90, right: 20, zIndex: 9999, width: 52, height: 52, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", transition: "transform 0.3s", textDecoration: "none" }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
        <svg width="26" height="26" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.812A11.94 11.94 0 0016 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.2 16.4c-.28-.14-1.67-.82-1.93-.92-.26-.1-.44-.14-.63.14-.19.28-.72.92-.88 1.1-.16.19-.33.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.63-1.54-1.9-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-1 .98-1 2.38s1.02 2.76 1.16 2.95c.14.19 2 3.06 4.85 4.29.68.29 1.2.47 1.62.6.68.21 1.3.18 1.79.11.54-.08 1.67-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.26-.19-.54-.33z"/></svg>
      </a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{ position: "fixed", bottom: 24, right: 20, zIndex: 9999, width: 52, height: 52, borderRadius: "50%", background: "#c9a96e", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(201,169,110,0.4)", transition: "transform 0.3s" }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
        <svg width="20" height="20" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15" /></svg>
      </button>
    </>
  );

  /* ── NAV ── */
  const NAV = (
    <nav style={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "space-between", padding: pick("14px 18px", "18px 32px", "24px 60px"), background: "#000", borderBottom: "1px solid rgba(255,255,255,0.06)", boxSizing: "border-box", backdropFilter: "blur(10px)" }}>
      <div onClick={() => go("home")} style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(18, 22, 26), fontWeight: 600, color: "#fff", letterSpacing: 2, cursor: "pointer", textTransform: "uppercase", whiteSpace: "nowrap" }}>
        The <span style={{ color: "#c9a96e" }}>Serenity</span> House
      </div>
      {!isMobile && (
        <ul style={{ display: "flex", gap: pick(0, 18, 28), listStyle: "none", padding: 0, margin: 0 }}>
          {["Home", "Rooms", "Services", "About", "Contact"].map((item) => (
            <li key={item}>
              <a href="#" onClick={(e) => { e.preventDefault(); go(item.toLowerCase()); }}
                style={{ color: page === item.toLowerCase() ? "#c9a96e" : "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: pick(10, 10, 11), letterSpacing: 2, textTransform: "uppercase", fontWeight: page === item.toLowerCase() ? 500 : 400, borderBottom: page === item.toLowerCase() ? "1px solid #c9a96e" : "none", paddingBottom: 2 }}>
                {item}
              </a>
            </li>
          ))}
        </ul>
      )}
      {!isMobile && (
        <button onClick={() => go("rooms")} style={{ background: "#c9a96e", color: "#1a1205", border: "none", padding: pick("10px 18px", "10px 22px", "12px 30px"), cursor: "pointer", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", minHeight: 44, fontWeight: 600 }}>
          {isTablet ? "Book" : "Book Now"}
        </button>
      )}
      {isMobile && (
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: "6px" }}>
          <span style={{ width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ width: 22, height: 2, background: "#fff", display: "block", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      )}
      {isMobile && menuOpen && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "#111", zIndex: 300 }}>
          {["Home", "Rooms", "Services", "About", "Contact"].map((item) => (
            <a key={item} href="#" onClick={(e) => { e.preventDefault(); go(item.toLowerCase()); }}
              style={{ display: "block", padding: "15px 20px", color: page === item.toLowerCase() ? "#c9a96e" : "#fff", textDecoration: "none", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              {item}
            </a>
          ))}
          <div style={{ padding: "14px 20px 18px" }}>
            <button onClick={() => go("rooms")} style={{ width: "100%", background: "#c9a96e", border: "none", color: "#1a1205", padding: "13px", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }}>Book Now</button>
          </div>
        </div>
      )}
    </nav>
  );

  /* ── CONTACT PAGE ── */
  if (page === "contact") {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        {/* Hero */}
        <div style={{ position: "relative", height: pick("55vh", "65vh", "75vh"), display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: navHeight, width: "100%" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(10,10,10,1))" }} />
          <div className="animate-up" style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 20px" }}>
            <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 12 }}>✦ Get In Touch ✦</span>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 52, 68), fontWeight: 300, color: "#fff", margin: 0, lineHeight: 1.1 }}>Contact Us</h1>
            <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "14px auto 0" }} />
          </div>
        </div>

        {/* Info + Form */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: pick("32px 16px 40px", "48px 32px 50px", "60px 40px 60px"), display: "flex", gap: pick(32, 40, 50), flexDirection: pick("column", "row", "row"), boxSizing: "border-box" }}>
          {/* Left Info */}
          <div className="animate-left" style={{ flex: 1 }}>
            <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 14 }}>✦ Reach Us ✦</span>
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 34, 42), fontWeight: 300, color: "#fff", marginBottom: 32, lineHeight: 1.2 }}>We'd Love To<br />Hear From You</h2>
            {[
              { icon: "📍", label: "Address", val: "G9, Islamabad, Pakistan" },
              { icon: "📞", label: "Phone", val: "+92 315490986" },
              { icon: "📧", label: "Email", val: "info@alhamidguesthouse.com" },
              { icon: "🕐", label: "Hours", val: "24 / 7 — Always Open" },
            ].map((info, i) => (
              <div key={i} style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, background: "#1a1a1a", border: "1px solid rgba(201,169,110,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{info.icon}</div>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#c9a96e", marginBottom: 4 }}>{info.label}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{info.val}</div>
                </div>
              </div>
            ))}
            <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#25D366", color: "#fff", textDecoration: "none", padding: "14px 28px", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600, marginTop: 8, transition: "transform 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
              <svg width="18" height="18" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.812A11.94 11.94 0 0016 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.2 16.4c-.28-.14-1.67-.82-1.93-.92-.26-.1-.44-.14-.63.14-.19.28-.72.92-.88 1.1-.16.19-.33.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.63-1.54-1.9-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-1 .98-1 2.38s1.02 2.76 1.16 2.95c.14.19 2 3.06 4.85 4.29.68.29 1.2.47 1.62.6.68.21 1.3.18 1.79.11.54-.08 1.67-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.26-.19-.54-.33z"/></svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Right Form */}
          <div className="animate-right" style={{ flex: 1 }}>
            <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.07)", padding: pick(24, 32, 40) }}>
              <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(24, 26, 30), fontWeight: 300, color: "#fff", marginBottom: 28, marginTop: 0 }}>Send a Message</h3>
              {[{ label: "Your Name", type: "text", placeholder: "Your full name" }, { label: "Email Address", type: "email", placeholder: "your@email.com" }, { label: "Phone Number", type: "tel", placeholder: "+92 315490986" }].map((field, i) => (
                <div key={i} style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>{field.label}</label>
                  <input type={field.type} placeholder={field.placeholder} style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", padding: "12px 14px", fontSize: 13, outline: "none", boxSizing: "border-box", transition: "border-color 0.3s" }}
                    onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                    onBlur={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"} />
                </div>
              ))}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>Your Message</label>
                <textarea placeholder="How can we help you?" rows={5} style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", padding: "12px 14px", fontSize: 13, outline: "none", boxSizing: "border-box", resize: "vertical", fontFamily: "Montserrat, sans-serif", transition: "border-color 0.3s" }}
                  onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                  onBlur={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"} />
              </div>
              <button style={{ width: "100%", background: "#c9a96e", color: "#1a1205", border: "none", padding: "16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>
                Send Message
              </button>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="animate-up" style={{ padding: pick("0 16px 40px", "0 32px 50px", "0 40px 60px"), maxWidth: 1100, margin: "0 auto", boxSizing: "border-box" }}>
          <div style={{ border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26562.70200529085!2d73.0478788!3d33.7295166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbef6ab4477f5%3A0x89dfd3eaf8a63ee2!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890"
              width="100%" height={pick(250, 300, 380)} style={{ border: 0, display: "block", filter: "grayscale(100%) invert(90%) contrast(90%)" }} allowFullScreen="" loading="lazy" title="Location" />
          </div>
        </div>
        {FLOATING}
      </div>
    );
  }

  /* ── SERVICES PAGE ── */
  if (page === "services") {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        <div style={{ position: "relative", height: pick("55vh", "65vh", "75vh"), display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: navHeight, width: "100%" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(10,10,10,1))" }} />
          <div className="animate-up" style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 20px" }}>
            <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 12 }}>✦ What We Provide ✦</span>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 52, 68), fontWeight: 300, color: "#fff", margin: 0, lineHeight: 1.1 }}>Our Services</h1>
            <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "14px auto 0" }} />
          </div>
        </div>
        <div style={{ textAlign: "center", padding: pick("32px 20px 16px", "40px 32px 20px", "60px 60px 20px") }}>
          <h2 className="animate-up" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 38, 48), fontWeight: 300, color: "#fff", marginBottom: 12 }}>Facilities & Services</h2>
          <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "repeat(2,1fr)", "repeat(3,1fr)"), gap: 16, padding: pick("16px 16px 40px", "20px 32px 50px", "40px 60px 60px") }}>
          {[
            { icon: "📶", title: "Internet & Technology", text: "Free high-speed Wi-Fi, television in every room, charging points, and a work desk so you stay connected." },
            { icon: "🛏", title: "Room Comfort", text: "Comfortable beds, clean bedsheets, air conditioning, private bathrooms with hot and cold water." },
            { icon: "🍳", title: "Food & Drinks", text: "Fresh breakfast every morning, tea and coffee service, nearby restaurant options and kitchen access." },
            { icon: "🧹", title: "Cleaning & Maintenance", text: "Daily housekeeping, clean fresh towels, and a full laundry service throughout your stay." },
            { icon: "🛎", title: "Guest Support", text: "24-hour reception, tourist information, taxi booking, and airport pickup whenever you need." },
            { icon: "🔒", title: "Safety & Security", text: "Security cameras, safe parking, secure door locks, and fire safety equipment for every guest." },
          ].map((card, i) => (
            <div key={i} className={i % 2 === 0 ? "animate-left" : "animate-right"}
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <div onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.35)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.12)"; }}
                style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.12)", padding: pick("24px 18px", "28px 22px", "36px 28px"), transition: "all 0.4s ease" }}>
                <div style={{ fontSize: pick(32, 36, 40), marginBottom: 14 }}>{card.icon}</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(20, 22, 24), color: "#c9a96e", marginBottom: 10 }}>{card.title}</div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, margin: 0 }}>{card.text}</p>
              </div>
            </div>
          ))}
        </div>
        {FLOATING}
      </div>
    );
  }

  /* ── ABOUT PAGE ── */
  if (page === "about") {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        <div style={{ position: "relative", height: pick("55vh", "65vh", "75vh"), display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: navHeight, width: "100%" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(10,10,10,1))" }} />
          <div className="animate-up" style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 20px" }}>
            <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 12 }}>✦ Our Story ✦</span>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(40, 56, 72), fontWeight: 300, color: "#fff", margin: 0 }}>About Us</h1>
            <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "16px auto 0" }} />
          </div>
        </div>
        <div style={{ padding: pick("32px 20px", "48px 40px", "80px") }}>
          <p className="animate-up" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(16, 19, 22), fontWeight: 300, color: "rgba(255,255,255,0.75)", lineHeight: 1.9, maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            "Our guest house is a comfortable and peaceful place for travelers who want a relaxing stay. We provide clean rooms, friendly service, and a welcoming environment for visitors from all around the world."
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "repeat(3,1fr)", "repeat(3,1fr)"), gap: 16, padding: pick("0 16px 40px", "0 32px 50px", "0 60px 60px") }}>
          {[{ icon: "📍", title: "Our Location", text: "Located in a quiet and beautiful area close to the city center, restaurants, and tourist attractions." }, { icon: "🏨", title: "Hospitality", text: "Our friendly staff is always ready to help guests. We believe in providing warm hospitality." }, { icon: "🎯", title: "Our Mission", text: "To provide a safe, clean, and affordable place for travelers while delivering excellent service." }].map((card, i) => (
            <div key={i} className={i % 2 === 0 ? "animate-left" : "animate-right"}>
              <div onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"; }}
                style={{ background: "#141414", border: "1px solid rgba(201,169,110,0.15)", padding: pick("24px 18px", "28px 22px", "40px 32px"), transition: "all 0.4s ease" }}>
                <div style={{ fontSize: pick(30, 32, 36), marginBottom: 16 }}>{card.icon}</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(22, 23, 26), fontWeight: 600, color: "#c9a96e", marginBottom: 12 }}>{card.title}</div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, margin: 0 }}>{card.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: r("repeat(2,1fr)", "repeat(4,1fr)", "repeat(4,1fr)", bp), borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {[{ num: "15+", label: "Years of Service" }, { num: "5K+", label: "Happy Guests" }, { num: "4.9★", label: "Average Rating" }, { num: "24/7", label: "Support" }].map((s, i) => (
            <div key={i} className="animate-up" style={{ transitionDelay: `${i * 0.1}s`, padding: pick("28px 10px", "32px 20px", "40px"), textAlign: "center", borderRight: r(i % 2 === 0 ? "1px solid rgba(255,255,255,0.06)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none", bp), borderBottom: r(i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none", "none", "none", bp), boxSizing: "border-box" }}>
              <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(32, 42, 52), fontWeight: 300, color: "#c9a96e", display: "block" }}>{s.num}</span>
              <span style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>{s.label}</span>
            </div>
          ))}
        </div>
        {FLOATING}
      </div>
    );
  }

  /* ── ROOM DETAIL PAGE ── */
  if (page === "roomDetail" && selectedRoom) {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        <div style={{ marginTop: navHeight }}>
          <div style={{ width: "100%", height: pick(320, 440, 560), overflow: "hidden", position: "relative" }}>
            <img src={selectedRoom.image} alt={selectedRoom.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />
            <div className="animate-left" style={{ position: "absolute", bottom: pick(18, 28, 40), left: pick(18, 32, 60) }}>
              <p style={{ fontSize: 10, letterSpacing: 3, color: "#c9a96e", textTransform: "uppercase", marginBottom: 8 }}>{selectedRoom.type}</p>
              <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 44, 60), fontWeight: 300, color: "#fff", margin: 0 }}>{selectedRoom.name}</h1>
            </div>
          </div>
          <div style={{ display: "flex", gap: pick(24, 40, 60), padding: pick("24px 16px", "40px 32px", "60px"), flexDirection: pick("column", "row", "row"), alignItems: "flex-start" }}>
            <div className="animate-left" style={{ flex: 1 }}>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 2, marginBottom: 32 }}>{selectedRoom.desc}</p>
              <div style={{ display: "flex", gap: pick(20, 30, 40), marginBottom: 32, flexWrap: "wrap" }}>
                {[{ label: "Beds", val: selectedRoom.beds }, { label: "Guests", val: selectedRoom.guests }, { label: "Size", val: selectedRoom.size }].map((s, i) => (
                  <div key={i}><p style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#c9a96e", marginBottom: 6 }}>{s.label}</p><p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, color: "#fff", margin: 0 }}>{s.val}</p></div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {selectedRoom.features.map((f, i) => (<span key={i} style={{ border: "1px solid rgba(201,169,110,0.4)", color: "rgba(255,255,255,0.7)", padding: "8px 14px", fontSize: 11 }}>{f}</span>))}
              </div>
            </div>
            <div className="animate-right" style={{ background: "#141414", padding: pick(20, 28, 40), border: "1px solid rgba(255,255,255,0.08)", boxSizing: "border-box", width: pick("100%", "320px", "380px"), flexShrink: 0 }}>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 32, 36), color: "#c9a96e", marginBottom: 4, marginTop: 0 }}>{selectedRoom.price}</p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>per night, taxes included</p>
              {["Check In", "Check Out"].map((label, i) => (<div key={i}><label style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>{label}</label><input type="date" className="date-input" style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 14px", marginBottom: 18, fontSize: 13, outline: "none", boxSizing: "border-box", colorScheme: "dark" }} /></div>))}
              <label style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>Guests</label>
              <select style={{ width: "100%", background: "#1e1e1e", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 14px", marginBottom: 28, fontSize: 13, outline: "none", boxSizing: "border-box" }}><option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option></select>
              <button style={{ width: "100%", background: "#c9a96e", color: "#1a1205", border: "none", padding: "16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>Book This Room</button>
            </div>
          </div>
        </div>
        {FLOATING}
      </div>
    );
  }

  /* ── ROOMS PAGE ── */
  if (page === "rooms") {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff", fontFamily: "Montserrat, sans-serif" }}>
        <link href={FONT} rel="stylesheet" />
        {NAV}
        <div className="animate-up" style={{ textAlign: "center", padding: pick("80px 20px 30px", "90px 32px 40px", "120px 20px 50px") }}>
          <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 14 }}>✦ Choose Your Stay ✦</span>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(36, 50, 64), fontWeight: 300, color: "#fff", marginBottom: 14 }}>Our Rooms</h1>
          <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "repeat(2,1fr)", "repeat(2,1fr)"), gap: 3, padding: pick("0 0 40px", "0 3px 50px", "0 3px 60px") }}>
          {rooms.map((room, i) => (
            <div key={room.id} className={i % 2 === 0 ? "animate-left" : "animate-right"} style={{ position: "relative", overflow: "hidden", cursor: "pointer", height: pick(240, 320, 400) }}
              onClick={() => { setSelectedRoom(room); go("roomDetail"); }}>
              <img src={room.image} alt={room.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s", display: "block" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.88), rgba(0,0,0,0.05))" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: pick(16, 22, 30) }}>
                <p style={{ fontSize: 9, letterSpacing: 3, color: "#c9a96e", textTransform: "uppercase", marginBottom: 6 }}>{room.type}</p>
                <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(20, 26, 32), fontWeight: 300, color: "#fff", marginBottom: 10 }}>{room.name}</h2>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(16, 19, 22), color: "#c9a96e" }}>{room.price}</span>
                  <button style={{ background: "#c9a96e", color: "#1a1205", border: "none", padding: pick("7px 14px", "9px 18px", "10px 24px"), fontSize: 10, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>View Room</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {FLOATING}
      </div>
    );
  }

  /* ── HOME PAGE ── */
  return (
    <div style={{ fontFamily: "Montserrat, sans-serif", background: "#0a0a0a", color: "#fff" }}>
      <link href={FONT} rel="stylesheet" />

      {/* Home Nav */}
      <nav style={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "space-between", padding: pick("14px 18px", "16px 32px", "24px 60px"), background: "#000", boxSizing: "border-box" }}>
        <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(16, 19, 26), fontWeight: 600, letterSpacing: 2, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", flexShrink: 0 }}>
          The <span style={{ color: "#c9a96e" }}>Serenity</span> House
        </div>
        {!isMobile && (
          <ul style={{ display: "flex", gap: pick(0, 20, 36), listStyle: "none", margin: 0, padding: 0 }}>
            {["Home", "Rooms", "Services", "About", "Contact"].map((item) => (
              <li key={item}><a href="#" onClick={(e) => { e.preventDefault(); go(item.toLowerCase()); }} style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: isTablet ? 10 : 12, letterSpacing: 2, textTransform: "uppercase", fontWeight: 500, cursor: "pointer" }}>{item}</a></li>
            ))}
          </ul>
        )}
        {isDesktop && (<button onClick={() => go("rooms")} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.6)", color: "#fff", padding: "10px 28px", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer" }}>Book Now</button>)}
        {isTablet && (<button onClick={() => go("rooms")} style={{ background: "#c9a96e", border: "none", color: "#1a1205", padding: "8px 16px", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 600, flexShrink: 0 }}>Book</button>)}
        {isMobile && (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: "6px", flexShrink: 0 }}>
            <span style={{ display: "block", width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <span style={{ display: "block", width: 22, height: 2, background: "#fff", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: 22, height: 2, background: menuOpen ? "#c9a96e" : "#fff", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        )}
        {isMobile && menuOpen && (
          <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "rgba(10,10,10,0.99)", borderBottom: "1px solid rgba(201,169,110,0.2)", zIndex: 300 }}>
            {["Home", "Rooms", "Services", "About", "Contact"].map((item) => (
              <a key={item} href="#" onClick={(e) => { e.preventDefault(); go(item.toLowerCase()); }} style={{ display: "block", padding: "15px 20px", color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", fontWeight: 500, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>{item}</a>
            ))}
            <div style={{ padding: "14px 20px 18px" }}>
              <button onClick={() => go("rooms")} style={{ width: "100%", background: "#c9a96e", border: "none", color: "#1a1205", padding: "13px", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }}>Book Now</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <div style={{ position: "relative", width: "100%", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.58)" }} />
        <div className="animate-up" style={{ position: "relative", zIndex: 10, textAlign: "center", padding: pick("0 20px", "0 40px", "0 20px"), maxWidth: pick(340, 600, 700), margin: "0 auto" }}>
          <span style={{ fontSize: pick(9, 10, 11), letterSpacing: pick(3, 4, 5), textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: pick(14, 18, 20) }}>✦ Luxury Guest House ✦</span>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(40, 64, 90), fontWeight: 300, lineHeight: 1.08, color: "#fff", marginBottom: pick(12, 14, 16) }}>
            Where <em style={{ color: "#e8d5b0" }}>Comfort</em><br />Meets Elegance
          </h1>
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(15, 20, 26), fontStyle: "italic", color: "rgba(255,255,255,0.7)", marginBottom: pick(32, 40, 48) }}>
            A sanctuary of warmth, beauty & unforgettable stays
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexDirection: pick("column", "row", "row"), alignItems: "center" }}>
            <button onClick={() => go("rooms")} style={{ background: "#c9a96e", color: "#1a1205", border: "none", padding: pick("14px 0", "14px 32px", "16px 44px"), fontSize: 11, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, cursor: "pointer", width: pick("100%", "auto", "auto"), maxWidth: pick(280, "none", "none") }}>Reserve Your Stay</button>
            <button onClick={() => go("rooms")} style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.55)", padding: pick("14px 0", "14px 32px", "16px 44px"), fontSize: 11, letterSpacing: 3, textTransform: "uppercase", cursor: "pointer", width: pick("100%", "auto", "auto"), maxWidth: pick(280, "none", "none") }}>Explore Rooms</button>
          </div>
        </div>
        {/* Stats */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.82)", display: "grid", gridTemplateColumns: pick("repeat(2,1fr)", "repeat(4,1fr)", "repeat(4,1fr)") }}>
          {[{ num: "24", label: "Luxury Rooms" }, { num: "4.9★", label: "Guest Rating" }, { num: "15+", label: "Years Service" }, { num: "24/7", label: "Concierge" }].map((s, i) => (
            <div key={i} className="animate-up" style={{ transitionDelay: `${i * 0.1}s`, padding: pick("16px 10px", "20px 16px", "24px 20px"), textAlign: "center", borderRight: r(i % 2 === 0 ? "1px solid rgba(255,255,255,0.08)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none", i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none", bp), borderBottom: r(i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none", "none", "none", bp) }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(22, 26, 28), fontWeight: 600, color: "#c9a96e" }}>{s.num}</div>
              <div style={{ fontSize: pick(8, 9, 10), letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ background: "#0f0f0f", padding: pick("40px 16px", "56px 32px", "80px 60px") }}>
        <div className="animate-up" style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#c9a96e", display: "block", marginBottom: 12 }}>✦ What Our Guests Say ✦</span>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: pick(28, 38, 48), fontWeight: 300, color: "#fff", marginBottom: 12 }}>Guest Reviews</h2>
          <div style={{ width: 50, height: 1, background: "#c9a96e", margin: "0 auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: pick("1fr", "repeat(2,1fr)", "repeat(3,1fr)"), gap: pick(14, 16, 20), maxWidth: 1100, margin: "0 auto" }}>
          {[
            { name: "Sarah M.", country: "United Kingdom", rating: 5, text: "Absolutely stunning place. Rooms spotless, staff incredibly welcoming, views breathtaking. We will definitely be back!", avatar: "S" },
            { name: "Ahmed K.", country: "United Arab Emirates", rating: 5, text: "Perfect stay from start to finish. Presidential Suite was beyond expectations. Butler service and jacuzzi were amazing.", avatar: "A" },
            { name: "Emily R.", country: "United States", rating: 5, text: "Came for a family trip and the Family Suite was perfect. Kids loved it and parents got to relax. 10 out of 10!", avatar: "E" },
            { name: "Hassan Z.", country: "Pakistan", rating: 5, text: "Best guest house in the area. Clean, comfortable and the breakfast was delicious every morning. Staff goes above and beyond.", avatar: "H" },
            { name: "Priya N.", country: "India", rating: 5, text: "Stayed in the Deluxe Room — the balcony view was incredible. Such a peaceful atmosphere. Highly recommend!", avatar: "P" },
            { name: "James L.", country: "Australia", rating: 5, text: "Wonderful experience. Team was responsive, rooms beautifully designed. The whole place felt like a luxury retreat.", avatar: "J" },
          ].map((review, i) => (
            <div key={i} className={i % 2 === 0 ? "animate-left" : "animate-right"} style={{ transitionDelay: `${(i % 3) * 0.12}s` }}>
              <div onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; e.currentTarget.style.transform = "translateY(-6px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}
                style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.07)", padding: pick("22px 18px", "24px 20px", "28px 24px"), transition: "all 0.4s ease", height: "100%", boxSizing: "border-box" }}>
                <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
                  {[...Array(review.rating)].map((_, s) => (<span key={s} style={{ color: "#c9a96e", fontSize: 14 }}>★</span>))}
                </div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: 20, fontStyle: "italic" }}>"{review.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#c9a96e", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Cormorant Garamond, serif", fontSize: 18, color: "#1a1205", flexShrink: 0 }}>{review.avatar}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{review.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 1 }}>{review.country}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {FLOATING}
    </div>
  );
}
