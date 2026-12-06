"use client";
import { useState } from "react";
import Link from "next/link";

const Footer = () => {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 py-24 px-6 md:px-20 text-2xl lg:text-3xl bg-bg-dark text-bg-text-less-dark">
        <div className="text-center md:text-left">
          Copyright © {new Date().getFullYear()}{" "}
          <span className="text-primary font-semibold">Zitouni</span>. All Rights
          Reserved.
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-4">
          <Link href="/privacy-policy">
            <span className="cursor-pointer hover:text-primary transition">
              Privacy Policy
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setDisclaimerOpen(true)}
            className="cursor-pointer hover:text-primary transition bg-transparent border-0 text-inherit p-0"
          >
            Disclaimer
          </button>
        </div>
      </div>

      {disclaimerOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-6"
          onClick={() => setDisclaimerOpen(false)}
        >
          <div
            className="max-w-2xl w-full rounded-2xl border border-white/10 bg-[#111418] p-8 text-white space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-primary">Disclaimer</h3>
            <p className="text-base text-gray-300 leading-relaxed">
              Software and engineering tools published under Taedj Dev are provided for
              professional, academic, and research workflows. Clinical tools (DentalTid)
              do not replace licensed medical judgment; CAE simulations (ZTA Mechanical)
              require engineering verification prior to manufacturing; and algorithmic
              trading tools (SMARTRAD) enforce risk discipline without guaranteeing profit.
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setDisclaimerOpen(false)}
                className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-black hover:opacity-90 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
