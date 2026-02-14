"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

/* ─── Vietnamese Valentine Wishes ─── */
const WISHES = [
  { emoji: "🌹", text: "Đây là valentine thứ hai chúng mình yêu nhau và cũng là ngày valentine đầu tiên anh được ở bên em nòooo" },
  { emoji: "💕", text: "Hello em yêu của anh. Hôm nay là ngày 14/02 là ngày valentine, ngày tình yêu của chúng mình. Hí hí" },
  { emoji: "💖", text: "Từ khi anh được ở bên em anh cảm thấy vui lắm ạ. Với anh ngày nào cũng là ngày hạnh phúc của chúng mình hết luôn ạ 💗" },
  { emoji: "🌸", text: "Anh mong chúng mình sẽ mãi yêu nhau như thế này, cùng nhau ở bên nhau thật lâu, yêu nhau thiệt nhiều luôn ạ" },
  { emoji: "✨", text: "Chúng mình đã trải qua cùng nhau nhiều chuyện vui buồn, nhưng cuối cùng anh mong chúng mình vẫn ở bên nhau nòoooo. Anh cảm thấy trân trọng tình yêu của chúng mình lắm ạ" },
  { emoji: "💝", text: "Đối với anh em quan trọng lắm ạ. Em hông chỉ là người yêu của anh mà em còn là người đồng hành cùng anh, người anh muốn bên cạnh thật lâu ạ" },
  { emoji: "🎀", text: "Anh chúc chúng ta sẽ có những ngày thật ấm áp bên nhau, nhiều niềm vui và chúng mình sẽ luôn yêu nhau thật nhiều" },
  { emoji: "💐", text: "Anh chúc Hồng Huệ của anh luôn khoẻ luôn vui tươi và luôn gặp được những điều may mắn nhóoo. Và anh ước anh sẽ được cùng em tận hưởng những điều đó nhóoo!!!" },
  { emoji: "🥰", text: "Anh chúc em yêu của anh ngày càng xinh đẹp, ngày càng rạng ngời và anh chúc chúng ta mọi việc sẽ luôn thuận lợi bên nhau, và may mắn sẽ đến với chúng ta thật nhiều ạaa. Em sẽ được luôn ở bên những người em yêu và đặc biệt là anh nòooooo hí hí" },
  { emoji: "", text: "Hồng Huệ ơi!!! Anh yêu em nhiều lắm <3" },
];

/* ─── Flower positions on the tree (mapped from SVG branch endpoints) ─── */
const FLOWER_POSITIONS = [
  { left: 129, top: 59, scale: 1.1, rot: -5 },    /* Branch 1 tip */
  { left: 254, top: 34, scale: 1.0, rot: 8 },      /* Branch 3 top center */
  { left: 379, top: 64, scale: 1.1, rot: -3 },     /* Branch 2 tip */
  { left: 69, top: 149, scale: 1.0, rot: 10 },     /* Branch 4 sub tip */
  { left: 139, top: 129, scale: 1.05, rot: -8 },   /* Branch 6 tip */
  { left: 339, top: 124, scale: 1.05, rot: 5 },    /* Branch 7 tip */
  { left: 409, top: 159, scale: 0.95, rot: -12 },  /* Branch 5 tip */
  { left: 139, top: 247, scale: 1.0, rot: 6 },     /* Branch 8 tip */
  { left: 339, top: 224, scale: 1.0, rot: -6 },    /* Branch 9 tip */
  { left: 219, top: 284, scale: 0.9, rot: 4 },     /* Branch 10 left */
];

/* ─── Leaf positions (along branch midpoints) ─── */
const LEAF_POSITIONS = [
  { left: 202, top: 103, rot: -30, scale: 0.9 },
  { left: 327, top: 100, rot: 40, scale: 0.8 },
  { left: 179, top: 188, rot: -50, scale: 0.85 },
  { left: 343, top: 185, rot: 25, scale: 0.75 },
  { left: 206, top: 262, rot: 55, scale: 0.75 },
  { left: 308, top: 245, rot: -25, scale: 0.75 },
  { left: 264, top: 78, rot: 45, scale: 0.65 },
  { left: 240, top: 180, rot: 30, scale: 0.8 },
];

/* ─── Bud positions ─── */
const BUD_POSITIONS = [
  { left: 156, top: 71 },
  { left: 271, top: 46 },
  { left: 310, top: 260 },
];

/* ─── Color sets for each flower ─── */
const FLOWER_COLORS = [
  { inner: "#ff7eb3", outer: "#ffd1dc", center: "#FFD700" },
  { inner: "#ff6f91", outer: "#ffc1d3", center: "#ffe066" },
  { inner: "#f48fb1", outer: "#fce4ec", center: "#FFD700" },
  { inner: "#ff80ab", outer: "#ffd6e0", center: "#ffcc33" },
  { inner: "#e91e63", outer: "#f8bbd0", center: "#FFD700" },
  { inner: "#ff85a1", outer: "#ffe0e8", center: "#ffe066" },
  { inner: "#ec407a", outer: "#fce4ec", center: "#FFD700" },
  { inner: "#ff9ab2", outer: "#fff0f5", center: "#ffcc33" },
  { inner: "#ff4081", outer: "#f8bbd0", center: "#FFD700" },
  { inner: "#f06292", outer: "#fce4ec", center: "#ffe066" },
];

/* ─── SVG Cherry Blossom Flower ─── */
function FlowerSVG({ colors }) {
  const gradId = `fg${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg className={styles.flowerSvg} viewBox="-28 -28 56 56">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={colors.outer} />
          <stop offset="100%" stopColor={colors.inner} />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-14"
          rx="9.5"
          ry="14"
          fill={`url(#${gradId})`}
          transform={`rotate(${angle})`}
          opacity="0.92"
          stroke={colors.inner}
          strokeWidth="0.4"
        />
      ))}
      <circle cx="0" cy="0" r="6" fill={colors.center} opacity="0.95" />
      <circle cx="0" cy="0" r="3.5" fill="#fff" opacity="0.3" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={Math.cos((a * Math.PI) / 180) * 4}
          cy={Math.sin((a * Math.PI) / 180) * 4}
          r="1"
          fill="#fff"
          opacity="0.4"
        />
      ))}
    </svg>
  );
}

/* ─── Flower interactive wrapper ─── */
function Flower({ index, position, onClick }) {
  return (
    <div
      className={styles.flower}
      style={{
        left: `${position.left}px`,
        top: `${position.top}px`,
        transform: `scale(${position.scale}) rotate(${position.rot}deg)`,
      }}
      onClick={() => onClick(index)}
      role="button"
      aria-label={`Bông hoa ${index + 1} - Bấm để xem lời chúc`}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick(index)}
    >
      <FlowerSVG colors={FLOWER_COLORS[index]} />
    </div>
  );
}

/* ─── Leaf SVG ─── */
function LeafSVG() {
  return (
    <svg className={styles.leafSvg} width="26" height="14" viewBox="0 0 26 14">
      <path
        d="M0 7 C5 0, 13 -2, 26 7 C13 16, 5 14, 0 7Z"
        fill="url(#leafGrad)"
        opacity="0.75"
      />
      <path d="M0 7 Q13 6.5 26 7" stroke="#2d5a1e" strokeWidth="0.5" fill="none" opacity="0.5" />
      <defs>
        <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a9e3c" />
          <stop offset="100%" stopColor="#2d5a1e" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Bud SVG ─── */
function BudSVG() {
  return (
    <svg className={styles.budSvg} viewBox="-10 -10 20 20">
      <ellipse cx="0" cy="-3" rx="4" ry="7" fill="#f48fb1" opacity="0.7" />
      <ellipse cx="-2" cy="-2" rx="3" ry="5" fill="#ff80ab" opacity="0.5" transform="rotate(-20)" />
      <ellipse cx="2" cy="-2" rx="3" ry="5" fill="#ff80ab" opacity="0.5" transform="rotate(20)" />
      <line x1="0" y1="4" x2="0" y2="9" stroke="#5D3A1A" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Sparkle SVG ─── */
function SparkleSVG() {
  return (
    <svg className={styles.sparkleSvg} width="12" height="12" viewBox="-6 -6 12 12">
      <line x1="0" y1="-5" x2="0" y2="5" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="-5" y1="0" x2="5" y2="0" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" stroke="#FFD700" strokeWidth="1" strokeLinecap="round" />
      <line x1="3.5" y1="-3.5" x2="-3.5" y2="3.5" stroke="#FFD700" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Falling Petal SVG ─── */
function FallingPetalSVG({ color }) {
  return (
    <svg className={styles.fallingPetalSvg} width="14" height="18" viewBox="0 0 14 18">
      <ellipse cx="7" cy="9" rx="6" ry="8" fill={color} opacity="0.7" />
      <ellipse cx="5" cy="7" rx="2.5" ry="3.5" fill="#fff" opacity="0.15" />
    </svg>
  );
}

/* ─── Wish Modal ─── */
function WishModal({ wish, onClose }) {
  if (!wish) return null;
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.wishCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.wishHearts}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className={styles.wishHeart}
              style={{
                left: `${10 + Math.random() * 80}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${4 + Math.random() * 3}s`,
                fontSize: `${12 + Math.random() * 10}px`,
              }}
            >
              {i % 2 === 0 ? "💕" : "✨"}
            </span>
          ))}
        </div>
        <div className={styles.wishEmoji}>{wish.emoji}</div>
        <p className={styles.wishText}>{wish.text}</p>
        <button className={styles.wishClose} onClick={onClose}>
          Đóng 💌
        </button>
      </div>
    </div>
  );
}

/* ─── Tree SVG ─── */
function TreeSVG() {
  return (
    <svg className={styles.treeSvg} viewBox="0 0 460 450" fill="none">
      {/* Main trunk with texture */}
      <path d="M230 450 C228 440, 224 380, 226 320 C228 270, 224 230, 228 180 C232 130, 228 90, 230 50"
        stroke="#4A2810" strokeWidth="20" strokeLinecap="round" fill="none" />
      <path d="M230 450 C232 440, 236 380, 234 320 C232 270, 236 230, 232 180 C228 130, 232 90, 230 50"
        stroke="#6B3A1F" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.4" />
      {/* Trunk bark texture */}
      <path d="M225 400 L228 360" stroke="#3a200d" strokeWidth="1" opacity="0.3" />
      <path d="M235 380 L232 340" stroke="#3a200d" strokeWidth="1" opacity="0.3" />
      <path d="M227 300 L230 260" stroke="#3a200d" strokeWidth="1" opacity="0.3" />

      {/* Branch 1 - top left large */}
      <path d="M230 80 C205 65, 165 45, 110 30" stroke="#4A2810" strokeWidth="9" strokeLinecap="round" />
      <path d="M160 50 C145 65, 128 85, 95 100" stroke="#4A2810" strokeWidth="5" strokeLinecap="round" />

      {/* Branch 2 - top right */}
      <path d="M230 70 C260 50, 310 30, 360 35" stroke="#4A2810" strokeWidth="8" strokeLinecap="round" />
      <path d="M310 35 C325 50, 340 60, 365 55" stroke="#4A2810" strokeWidth="4" strokeLinecap="round" />

      {/* Branch 3 - top center */}
      <path d="M230 60 C230 40, 232 20, 235 5" stroke="#4A2810" strokeWidth="6" strokeLinecap="round" />

      {/* Branch 4 - mid left */}
      <path d="M228 155 C195 145, 140 135, 65 125" stroke="#4A2810" strokeWidth="10" strokeLinecap="round" />
      <path d="M140 135 C125 150, 105 170, 80 185" stroke="#4A2810" strokeWidth="5" strokeLinecap="round" />
      <path d="M105 130 C90 120, 70 115, 50 120" stroke="#4A2810" strokeWidth="4" strokeLinecap="round" />

      {/* Branch 5 - mid right */}
      <path d="M232 145 C270 125, 320 110, 390 130" stroke="#4A2810" strokeWidth="8" strokeLinecap="round" />
      <path d="M330 118 C345 130, 365 140, 400 145" stroke="#4A2810" strokeWidth="4" strokeLinecap="round" />

      {/* Branch 6 - upper-mid left */}
      <path d="M229 115 C200 108, 165 105, 120 100" stroke="#4A2810" strokeWidth="6" strokeLinecap="round" />

      {/* Branch 7 - upper-mid right */}
      <path d="M231 105 C260 95, 290 90, 320 95" stroke="#4A2810" strokeWidth="6" strokeLinecap="round" />

      {/* Branch 8 - lower left */}
      <path d="M228 210 C195 205, 150 210, 120 218" stroke="#4A2810" strokeWidth="7" strokeLinecap="round" />

      {/* Branch 9 - lower right */}
      <path d="M232 200 C260 205, 295 200, 320 195" stroke="#4A2810" strokeWidth="5.5" strokeLinecap="round" />

      {/* Branch 10 - lower center sub */}
      <path d="M230 260 C225 255, 215 250, 200 255" stroke="#4A2810" strokeWidth="5" strokeLinecap="round" />
      <path d="M230 260 C238 255, 250 252, 265 255" stroke="#4A2810" strokeWidth="4.5" strokeLinecap="round" />

      {/* Branch 11 - new lower right */}
      <path d="M232 300 C260 295, 290 290, 310 290" stroke="#4A2810" strokeWidth="5" strokeLinecap="round" />

      {/* Extra small twigs for fullness */}
      <path d="M170 48 C160 55, 155 62, 148 70" stroke="#4A2810" strokeWidth="3" strokeLinecap="round" />
      <path d="M310 33 C320 40, 328 48, 335 58" stroke="#4A2810" strokeWidth="3" strokeLinecap="round" />
      <path d="M150 210 C140 220, 128 228, 115 230" stroke="#4A2810" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M290 200 C305 210, 315 218, 330 220" stroke="#4A2810" strokeWidth="3" strokeLinecap="round" />

      {/* Highlight edges */}
      <path d="M230 80 C205 65, 165 45, 110 30" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" opacity="0.2" />
      <path d="M228 155 C195 145, 140 135, 65 125" stroke="#8B5E3C" strokeWidth="2.5" strokeLinecap="round" opacity="0.2" />
    </svg>
  );
}

/* ─── Pre-compute random values for consistent SSR/CSR ─── */
const PETAL_COLORS = ["#ffb6c1", "#ffd1dc", "#ff9ab2", "#ffc1d3", "#f8bbd0", "#ffe0e8", "#fce4ec"];

const FALLING_PETALS = Array.from({ length: 3 }, (_, i) => ({
  id: i,
  left: `${(i * 33) % 100}%`,
  duration: `${12 + (i * 2) % 4}s`,
  delay: `${(i * 3) % 8}s`,
  color: PETAL_COLORS[i % PETAL_COLORS.length],
}));

const FLOATING_HEARTS = [];

const BOKEH_DOTS = [];

const SPARKLE_DATA = [];

/* ─── Main Component ─── */
export default function Home() {
  const [selectedWish, setSelectedWish] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={styles.scene}>
      {/* Bokeh background */}
      {mounted && (
        <div className={styles.bokeh}>
          {BOKEH_DOTS.map((dot) => (
            <div
              key={dot.id}
              className={styles.bokehDot}
              style={{
                left: dot.left,
                top: dot.top,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                background: dot.color,
                animationDelay: dot.delay,
                animationDuration: dot.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* Falling petals */}
      {mounted && (
        <div className={styles.fallingPetals}>
          {FALLING_PETALS.map((p) => (
            <div
              key={p.id}
              className={styles.fallingPetal}
              style={{
                left: p.left,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            >
              <FallingPetalSVG color={p.color} />
            </div>
          ))}
        </div>
      )}

      {/* Floating hearts */}
      {mounted && (
        <div className={styles.floatingHearts}>
          {FLOATING_HEARTS.map((h) => (
            <span
              key={h.id}
              className={styles.floatingHeart}
              style={{
                left: h.left,
                animationDuration: h.duration,
                animationDelay: h.delay,
                fontSize: h.size,
              }}
            >
              {h.emoji}
            </span>
          ))}
        </div>
      )}

      {/* Title */}
      <h1 className={styles.title}>🌸 Happy Valentine Của Chúng Ta 🌸</h1>
      {/* <p className={styles.subtitle}>✦ Bấm vào mỗi bông hoa để nhận lời chúc yêu thương ✦</p> */}

      {/* Ground glow */}
      <div className={styles.groundGlow}></div>

      {/* Tree + Pot container */}
      <div className={styles.treeContainer}>
        {/* Glow behind tree */}
        <div className={styles.treeGlow}></div>

        {/* SVG Tree */}
        <TreeSVG />

        {/* Leaves along branches */}
        {LEAF_POSITIONS.map((lp, i) => (
          <div
            key={i}
            className={styles.leaf}
            style={{
              left: `${lp.left}px`,
              top: `${lp.top}px`,
              transform: `rotate(${lp.rot}deg) scale(${lp.scale})`,
            }}
          >
            <LeafSVG />
          </div>
        ))}

        {/* Small buds */}
        {BUD_POSITIONS.map((bp, i) => (
          <div
            key={i}
            className={styles.bud}
            style={{ left: `${bp.left}px`, top: `${bp.top}px` }}
          >
            <BudSVG />
          </div>
        ))}

        {/* Flowers */}
        {FLOWER_POSITIONS.map((pos, i) => (
          <Flower
            key={i}
            index={i}
            position={pos}
            onClick={(idx) => setSelectedWish(WISHES[idx])}
          />
        ))}

        {/* Sparkles */}
        {mounted &&
          SPARKLE_DATA.map((sp, i) => (
            <div
              key={i}
              className={styles.sparkle}
              style={{
                left: `${sp.left}px`,
                top: `${sp.top}px`,
                animationDelay: `${i * 0.6}s`,
                animationDuration: `${2 + (i % 3) * 0.5}s`,
              }}
            >
              <SparkleSVG />
            </div>
          ))}

        {/* Soil */}
        <div className={styles.soil}></div>

        {/* Flower Pot */}
        <div className={styles.pot}>
          <div className={styles.potRibbon}>
            <div className={styles.ribbonBow}>
              <div className={styles.ribbonLeft}></div>
              <div className={styles.ribbonCenter}></div>
              <div className={styles.ribbonRight}></div>
              <div className={styles.ribbonTailLeft}></div>
              <div className={styles.ribbonTailRight}></div>
            </div>
          </div>
          <div className={styles.potRim}></div>
          <div className={styles.potBody}>
            <div className={styles.potHeart}>Quý Minh<br />❤️<br />Hồng Huệ</div>
            {/* <div className={styles.potDecor}>
              <div className={styles.potDot}></div>
              <div className={styles.potDot}></div>
              <div className={styles.potDot}></div>
            </div> */}
          </div>
          <div className={styles.potBase}></div>
        </div>
      </div>

      {/* Wish Modal */}
      <WishModal wish={selectedWish} onClose={() => setSelectedWish(null)} />
    </div>
  );
}
