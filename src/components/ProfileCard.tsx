/* eslint-disable */
"use client";

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './ProfileCard.css';

const springValues = {
  damping: 30,
  stiffness: 100,
  mass: 1
};

interface ProfileCardProps {
  name?: string;
  title?: string;
  handle?: string;
  status?: string;
  contactText?: string;
  avatarUrl?: string;
  showUserInfo?: boolean;
  enableTilt?: boolean;
  behindGlowColor?: string;
  behindGlowEnabled?: boolean;
  innerGradient?: string;
  iconUrl?: string;
}

export default function ProfileCard({
  name = "Your Name",
  title = "Apparel Designer",
  handle = "yourhandle",
  status = "Available for Work",
  contactText = "Contact Me",
  avatarUrl = "/cazo_cover.png",
  showUserInfo = true,
  enableTilt = true,
  behindGlowColor = "rgba(0, 214, 255, 0.45)",
  behindGlowEnabled = true,
  innerGradient = "linear-gradient(145deg,#00D6FF18 0%,#ffffff08 100%)",
}: ProfileCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), springValues);
  const rotateY = useSpring(useMotionValue(0), springValues);
  const scale = useSpring(1, springValues);
  const opacity = useSpring(0);

  const [mouseX, setMouseX] = useState("50%");
  const [mouseY, setMouseY] = useState("50%");

  function handleMouse(e: React.MouseEvent) {
    if (!ref.current || !enableTilt) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    const rotateAmplitude = 12;
    const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;

    rotateX.set(rotationX);
    rotateY.set(rotationY);

    // For CSS glare/glow gradient
    const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setMouseX(`${px}%`);
    setMouseY(`${py}%`);
  }

  function handleMouseEnter() {
    if (!enableTilt) return;
    scale.set(1.02);
    opacity.set(1);
  }

  function handleMouseLeave() {
    if (!enableTilt) return;
    opacity.set(0);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    setMouseX("50%");
    setMouseY("50%");
  }

  return (
    <figure
      ref={ref}
      className="profile-card-figure"
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="profile-card-inner"
        style={{
          width: '100%',
          height: '100%',
          rotateX,
          rotateY,
          scale
        }}
      >
        {/* Glow behind the card */}
        {behindGlowEnabled && (
          <motion.div
            className="profile-card-behind-glow"
            style={{
              background: behindGlowColor,
              opacity,
              left: mouseX,
              top: mouseY
            }}
          />
        )}

        {/* Card Background gradient */}
        <div className="profile-card-background" style={{ background: innerGradient }} />

        {/* Avatar Image (fills top portion) */}
        <img
          src={avatarUrl}
          alt={name}
          className="profile-card-img"
        />

        {/* Bottom Info Bar */}
        {showUserInfo && (
          <div className="profile-card-info">
            <div className="profile-card-header">
              <img src={avatarUrl} alt={handle} className="profile-card-avatar-mini" />
              <div className="profile-card-meta">
                <h3>{name}</h3>
                <p>@{handle} • {title}</p>
              </div>
            </div>

            {status && (
              <div className="profile-card-status">
                <span className="status-dot" />
                {status}
              </div>
            )}

            <button className="profile-card-action">
              {contactText}
            </button>
          </div>
        )}

        {/* Glare effect matching pointer */}
        <div
          className="profile-card-glare"
          style={{ '--mouse-x': mouseX, '--mouse-y': mouseY } as any}
        />
      </motion.div>
    </figure>
  );
}
