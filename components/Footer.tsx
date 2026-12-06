import React from "react";
import Container from "./Container";
import { Code2, ArrowUp, Code } from "lucide-react";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0A0A] text-[#FFF9E5]">
      {/* Decorative curved top shape */}
      {/* <div className="absolute -top-20 left-1/2 h-32 w-[500px] -translate-x-1/2 rounded-b-[50%] bg-[#FFF9E5]" /> */}

      <Container>
        <div className="relative z-10 py-16">
          {/* Main Footer */}
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold">
              Aarohi <span className="text-[#D15D54]">Modi</span>
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Frontend & Full-Stack Developer
            </p>

            {/* Navigation */}
            <nav className="mt-7 flex flex-wrap justify-center gap-7 text-sm">
              <a
                href="#home"
                className="transition-colors hover:text-[#D15D54]"
              >
                Home
              </a>

              <a
                href="#about"
                className="transition-colors hover:text-[#D15D54]"
              >
                About
              </a>

              <a
                href="#projects"
                className="transition-colors hover:text-[#D15D54]"
              >
                Projects
              </a>

              <a
                href="#contact"
                className="transition-colors hover:text-[#D15D54]"
              >
                Contact
              </a>
            </nav>

            {/* Social Icons */}
            {/* <div className="mt-7 flex gap-3">
              <a
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 transition-all hover:border-[#D15D54] hover:bg-[#D15D54] hover:text-white"
              >
                <Code2 size={18} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 transition-all hover:border-[#D15D54] hover:bg-[#D15D54] hover:text-white"
              >
                <Code2 size={18} />
              </a>

              <a
                href="#contact"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 transition-all hover:border-[#D15D54] hover:bg-[#D15D54] hover:text-white"
              >
                <Code2 size={18} />
              </a>
            </div> */}
          </div>

          {/* Bottom */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 text-sm text-gray-500 sm:flex-row">
            <p>© 2026-2027 Aarohi Modi. All rights reserved.</p>

            <p>
              Built with <span className="text-[#D15D54]">Next.js</span> &
              Tailwind CSS
            </p>

            <a
              href="#home"
              className="flex items-center gap-2 text-gray-400 transition-colors hover:text-[#D15D54]"
            >
              Back to top
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
