"use client";

import { useState, type CSSProperties } from "react";
import { ChatIcon, CheckIcon, ClockIcon, PhoneIcon, PinIcon } from "./icons";

/**
 * Before/after slider (Pixel §6 mechanics, Mask §3 copy).
 * Real range input drives --split: touch, mouse, keyboard native.
 */
export function BeforeAfter() {
  const [split, setSplit] = useState(55);
  const [touched, setTouched] = useState(false);

  return (
    <div>
      <p className="visually-hidden">
        Before, just an Instagram profile: prices by DM, hours in stories,
        booking by waiting for a reply, location somewhere in the bio.
        After, your page: prices up front, hours clear, WhatsApp or call in
        one tap, directions in one tap.
      </p>
      <div
        className="ba-stage"
        style={{ "--split": `${split}%` } as CSSProperties}
      >
        {/* BEFORE — profile only */}
        <div className="ba-layer ba-before" aria-hidden="true">
          <span className="ba-label ba-label--before">BEFORE</span>
          <div className="ba-before-inner">
            <span className="ba-avatar" />
            <p className="ba-handle-name">@your.shop</p>
            <p className="ba-panel-title">Just an Instagram profile</p>
            <ul className="ba-list ba-list--before">
              <li>Prices? “DM us”</li>
              <li>Hours? Check the stories</li>
              <li>Book? Wait for a reply</li>
              <li>Location? Somewhere in the bio</li>
            </ul>
            <div className="ba-link-pile">
              <span>linktr.ee/…</span>
              <span>bit.ly/…</span>
              <span>DM for prices</span>
            </div>
            <p className="ba-buried">
              <PhoneIcon /> Number buried in highlights
            </p>
          </div>
        </div>

        {/* AFTER — your page */}
        <div className="ba-layer ba-after" aria-hidden="true">
          <span className="ba-label ba-label--after">AFTER — YOUR PAGE</span>
          <div className="ba-after-inner">
            <div className="ba-shop-head">
              <span className="phone-avatar">Y</span>
              <span>
                <span className="ba-shop-name">Your Shop</span>
                <span className="ba-shop-sub">Barbershop · Open till 8 pm</span>
              </span>
            </div>
            <p className="ba-panel-title ba-panel-title--after">
              One link. Everything answered.
            </p>
            <ul className="ba-list ba-list--after">
              <li>
                <CheckIcon /> Prices, right up front — Haircut $25
              </li>
              <li>
                <CheckIcon /> Hours, clear every day
              </li>
              <li>
                <CheckIcon /> WhatsApp or call — one tap
              </li>
              <li>
                <CheckIcon /> Directions — one tap
              </li>
            </ul>
            <span className="ba-wa-btn">
              <ChatIcon /> Chat on WhatsApp
            </span>
            <p className="ba-hours">
              <ClockIcon /> Mon–Sat · 9 am – 8 pm
              <span className="ba-hours-pin">
                <PinIcon /> Directions
              </span>
            </p>
          </div>
        </div>

        <div className="ba-handle" aria-hidden="true">
          <span className="ba-disc">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l-5 7 5 7M15 5l5 7-5 7" />
            </svg>
          </span>
        </div>
        {!touched && <span className="ba-hint">← Drag to compare →</span>}

        <input
          className="ba-range"
          type="range"
          min={4}
          max={96}
          value={split}
          aria-label="Reveal the website version"
          aria-valuetext={`${100 - split}% website shown`}
          onInput={(e) => {
            setSplit(Number((e.target as HTMLInputElement).value));
            setTouched(true);
          }}
        />
      </div>
      <p className="ba-under">
        Same shop. Same Instagram. Now customers can actually reach you.
      </p>
    </div>
  );
}
