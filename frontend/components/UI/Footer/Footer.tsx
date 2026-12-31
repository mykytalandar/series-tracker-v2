"use client";

import Container from "@/components/shared/Container/Container";
import MobileFooter from "./components/MobileFooter";
import DesktopFooter from "./components/DesktopFooter";

export default function Footer() {
  return (
    <footer className="pt-[20px] pb-[40px] lg:py-[30px] border-t-2 border-border">
      {/* Mobile/Tablet Footer */}
      <Container className="lg:hidden">
        <MobileFooter />
      </Container>

      {/* Desktop Footer */}
      <Container className="hidden lg:block">
        <DesktopFooter />
      </Container>
    </footer>
  );
}
