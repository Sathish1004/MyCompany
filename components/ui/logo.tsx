import Link from "next/link";
import Image from "next/image";
import React from "react";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

// Prolync.png actual dimensions: 998x340px (aspect ratio ~2.94:1)
// Default display size maintains aspect ratio
export default function Logo({ width = 150, height = 51, className = "" }: LogoProps) {
  return (
    <Link href="#home" className={`inline-flex ${className}`} aria-label="Prolync - Empowering Education" style={{ marginTop: '13px' }}>
      <Image
        src="/images/Prolync.png"
        alt="Prolync - Empowering Education Through Digital Innovation"
        width={width}
        height={height}
        priority
        className="object-contain"
        onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
          console.error("Failed to load Prolync logo");
          // Fallback: hide the image if it fails to load
          e.currentTarget.style.display = "none";
        }}
      />
    </Link>
  );
}
