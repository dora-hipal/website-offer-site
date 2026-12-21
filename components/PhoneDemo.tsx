"use client";

import { useEffect, useRef } from "react";
import { ChatIcon, ClockIcon, PhoneIcon, PinIcon } from "./icons";

/**
 * Live phone mockup (Pixel §5, Mask copy §2 Set A — barbershop).
 * 9s CSS loop: WhatsApp pill pulses -> tap -> chat slides up ->
 * customer asks -> typing -> shop replies -> booked -> reset.
 * Labelled EXAMPLE, header "Your Shop" (Mask honesty rules).
 * Pauses off-screen / tab-hidden / hover. Desktop tilt ±4deg.
 */
export function PhoneDemo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let inView = true;
    const apply = () =>
      el.classList.toggle("is-paused", !inView || document.hidden);
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              apply();
            },
            { threshold: 0.05 },
          )
        : null;
    io?.observe(el);
    document.addEventListener("visibilitychange", apply);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", apply);
    };
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const tilt = tiltRef.current;
    const wrap = wrapRef.current;
    if (!tilt || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = wrap.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8; // ±4deg
    const y = (0.5 - (e.clientY - r.top) / r.height) * 6;
    tilt.style.setProperty("--tilt-x", `${y.toFixed(2)}deg`);
    tilt.style.setProperty("--tilt-y", `${x.toFixed(2)}deg`);
    tilt.classList.add("is-tracking");
  };
  const onLeave = () => {
    const tilt = tiltRef.current;
    if (!tilt) return;
    tilt.classList.remove("is-tracking");
    tilt.style.setProperty("--tilt-x", "2deg");
    tilt.style.setProperty("--tilt-y", "-6deg");
  };

  return (
    <div className="phone-zone">
      <p className="phone-example-label">
        EXAMPLE — this is what one tap on your website starts
      </p>
      <div
        ref={wrapRef}
        className="phone-demo"
        role="img"
        aria-label="Animated example: a customer taps the WhatsApp button on a barbershop's one-page website and books a slot by chat."
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="phone-float">
          <div ref={tiltRef} className="phone-tilt">
            <div className="phone-frame" aria-hidden="true">
              <div className="phone-notch" />
              <div className="phone-screen">
                <span className="phone-example-pill">EXAMPLE</span>

                {/* Layer A — shop page */}
                <div className="phone-shop">
                  <div className="phone-status">
                    <span>9:41</span>
                    <span className="phone-status-icons">
                      <span className="sig" />
                      <span className="wifi" />
                      <span className="batt" />
                    </span>
                  </div>
                  <div className="phone-shop-head">
                    <span className="phone-avatar">Y</span>
                    <span className="phone-shop-id">
                      <span className="phone-shop-name">Your Shop</span>
                      <span className="phone-shop-sub">
                        Barbershop · Open till 8 pm
                      </span>
                    </span>
                    <span className="phone-url-pill">yourshop.com</span>
                  </div>
                  <div className="phone-hero-strip">
                    <span>Walk in.</span>
                    <span>Walk out sharp.</span>
                  </div>
                  <div className="phone-menu">
                    <div className="phone-menu-row">
                      <span className="phone-thumb phone-thumb--a" />
                      <span className="phone-menu-name">Haircut</span>
                      <span className="phone-menu-price">$25</span>
                    </div>
                    <div className="phone-menu-row">
                      <span className="phone-thumb phone-thumb--b" />
                      <span className="phone-menu-name">Beard trim</span>
                      <span className="phone-menu-price">$15</span>
                    </div>
                  </div>
                  <p className="phone-hours">
                    <ClockIcon /> Mon–Sat · 9 am – 8 pm
                  </p>
                  <div className="phone-actions">
                    <span className="phone-wa-wrap">
                      <span className="tap-ring" />
                      <span className="phone-wa-btn">
                        <ChatIcon /> Chat on WhatsApp
                      </span>
                    </span>
                    <span className="phone-action-sq">
                      <PhoneIcon />
                    </span>
                    <span className="phone-action-sq">
                      <PinIcon />
                    </span>
                  </div>
                </div>

                {/* Layer B — chat (Mask Set A) */}
                <div className="phone-chat">
                  <div className="chat-head">
                    <span className="phone-avatar phone-avatar--chat">Y</span>
                    <span className="chat-id">
                      <span className="chat-name">Your Shop</span>
                      <span className="chat-online">online</span>
                    </span>
                  </div>
                  <div className="chat-body">
                    <span className="chat-date">TODAY</span>
                    <div className="bubble bubble--customer bubble--c1">
                      Hi! Do you have a slot today after 5?
                      <span className="bubble-time">
                        9:41 <span className="bubble-ticks">✓✓</span>
                      </span>
                    </div>
                    <div className="typing" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="bubble bubble--shop bubble--s1">
                      Hi! Yes — 5:30 is free. Shall I book you in?
                      <span className="bubble-time">9:41</span>
                    </div>
                    <div className="bubble bubble--customer bubble--c2">
                      Perfect, please book 5:30
                      <span className="bubble-time">
                        9:42 <span className="bubble-ticks">✓✓</span>
                      </span>
                    </div>
                    <div className="bubble bubble--shop bubble--s2">
                      Done ✓ See you at 5:30. Tap here for directions
                      <span className="bubble-time">9:42</span>
                    </div>
                  </div>
                  <div className="chat-input">
                    <span className="chat-input-pill">Message</span>
                    <span className="chat-send">→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating chips */}
        <span className="phone-chip phone-chip--1" aria-hidden="true">
          <span className="phone-chip-inner">
            <span className="chip-icon">
              <ChatIcon />
            </span>
            WhatsApp booking
          </span>
        </span>
        <span className="phone-chip phone-chip--2" aria-hidden="true">
          <span className="phone-chip-inner">
            <span className="chip-icon">
              <ClockIcon />
            </span>
            Open now · till 8 pm
          </span>
        </span>
        <span className="phone-chip phone-chip--3" aria-hidden="true">
          <span className="phone-chip-inner">
            <span className="chip-icon">
              <PinIcon />
            </span>
            Get directions
          </span>
        </span>
      </div>
      <p className="phone-caption">
        One tap on your page. The customer is already talking to you. No
        missed bookings, no missed orders.
      </p>
    </div>
  );
}
