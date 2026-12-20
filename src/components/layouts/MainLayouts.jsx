import { useState } from "react";
import { Outlet } from "react-router-dom";
import SplashScreen from "../SplashScreen";
 import Navbar from "./Navbar";
 import Footer from "./Footer";  

const SPLASH_STORAGE_KEY = "nexora_splash_done";

function readSplashDone() {
  if (typeof window === "undefined") return false;
  if (window.__NEXORA_SPLASH_DONE__) return true;

  try {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeSplashDone() {
  if (typeof window === "undefined") return;
  window.__NEXORA_SPLASH_DONE__ = true;

  try {
    window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
  } catch {
    // تجاهل إذا كان التخزين غير متاح
  }
}

export default function MainLayouts() {
  const [splashDone, setSplashDone] = useState(() => readSplashDone());

  const handleSplashDone = () => {
    writeSplashDone();
    window.dispatchEvent(new CustomEvent("nexora:splash-done"));
    setSplashDone(true);
  };

  return (
    <>
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}

      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}