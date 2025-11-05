"use client";

import { useState, FormEvent } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Google Apps Script Web App URL (환경변수 또는 설정에서 관리)
      const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";

      if (!GOOGLE_SCRIPT_URL) {
        setSubmitMessage("설정 오류가 발생했습니다. 관리자에게 문의해주세요.");
        setIsSubmitting(false);
        return;
      }

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          timestamp: new Date().toISOString(),
        }),
      });

      // no-cors 모드에서는 응답을 확인할 수 없으므로 성공으로 간주
      setSubmitMessage("감사합니다! 곧 연락드리겠습니다.");
      setFormData({ name: "", email: "", phone: "" });
    } catch (error) {
      setSubmitMessage("전송 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-starbucks-dark via-starbucks-green to-starbucks-dark overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        {/* Logo */}
        <div className="absolute top-8 left-8 z-10">
          <img
            src="/logo.svg"
            alt="Starbucks"
            className="w-12 h-12 md:w-16 md:h-16 drop-shadow-lg"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
            매일의 커피 한 잔이
            <br />
            특별한 선물로
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-starbucks-light mb-4 text-balance">
            스타벅스 리워드로 시작하세요
          </p>

          <p className="text-base md:text-lg text-starbucks-light/90 mb-12 text-balance max-w-2xl mx-auto">
            좋아하는 음료를 마실 때마다 별을 모으고,
            <br className="hidden md:block" />
            특별한 혜택으로 돌려받는 즐거움
          </p>

          <a
            href="#cta"
            className="inline-block bg-white text-starbucks-green px-10 py-4 rounded-full text-lg md:text-xl font-semibold hover:bg-starbucks-light transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            첫 별 받고 시작하기
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Value Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-starbucks-dark mb-16 md:mb-24 text-balance">
            당신을 위한 특별한 혜택
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Value 1 */}
            <div className="text-center p-8 rounded-3xl bg-starbucks-cream hover:bg-starbucks-light transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 mx-auto mb-6 bg-starbucks-green rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-starbucks-dark mb-4">
                별을 모아 무료로 즐기세요
              </h3>
              <p className="text-gray-600 leading-relaxed">
                매장 방문할 때마다 쌓이는 별,
                <br />
                좋아하는 메뉴로 교환하는 기쁨
              </p>
            </div>

            {/* Value 2 */}
            <div className="text-center p-8 rounded-3xl bg-starbucks-cream hover:bg-starbucks-light transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 mx-auto mb-6 bg-starbucks-green rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-starbucks-dark mb-4">
                특별한 날, 더 특별하게
              </h3>
              <p className="text-gray-600 leading-relaxed">
                생일에는 무료 음료 쿠폰,
                <br />
                회원만을 위한 시즌 이벤트와 프로모션
              </p>
            </div>

            {/* Value 3 */}
            <div className="text-center p-8 rounded-3xl bg-starbucks-cream hover:bg-starbucks-light transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 mx-auto mb-6 bg-starbucks-green rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-starbucks-dark mb-4">
                시간을 아끼는 스마트한 선택
              </h3>
              <p className="text-gray-600 leading-relaxed">
                앱으로 미리 주문하고,
                <br />
                매장에서 기다림 없이 바로 픽업
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="py-20 md:py-32 px-6 md:px-12 bg-gradient-to-br from-starbucks-green to-starbucks-dark relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
            오늘부터 시작하는
            <br />
            나만의 여유
          </h2>

          <p className="text-starbucks-light text-base md:text-lg mb-8">
            정보를 남겨주시면 특별한 혜택을 안내해드립니다
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            <div className="space-y-5">
              {/* 이름 */}
              <div className="text-left">
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-starbucks-dark mb-2"
                >
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-starbucks-light focus:border-starbucks-green focus:outline-none transition-colors text-gray-900"
                  placeholder="홍길동"
                />
              </div>

              {/* 이메일 */}
              <div className="text-left">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-starbucks-dark mb-2"
                >
                  이메일 <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-starbucks-light focus:border-starbucks-green focus:outline-none transition-colors text-gray-900"
                  placeholder="example@email.com"
                />
              </div>

              {/* 전화번호 */}
              <div className="text-left">
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-starbucks-dark mb-2"
                >
                  전화번호 <span className="text-gray-400 text-xs">(선택)</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-starbucks-light focus:border-starbucks-green focus:outline-none transition-colors text-gray-900"
                  placeholder="010-1234-5678"
                />
              </div>

              {/* 제출 버튼 */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-starbucks-green text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-starbucks-dark transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? "전송 중..." : "첫 별 받고 시작하기"}
              </button>

              {/* 제출 메시지 */}
              {submitMessage && (
                <p
                  className={`text-sm font-medium ${
                    submitMessage.includes("감사합니다")
                      ? "text-starbucks-green"
                      : "text-red-500"
                  }`}
                >
                  {submitMessage}
                </p>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-6">
              제공하신 정보는 스타벅스 리워드 안내 목적으로만 사용됩니다.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-starbucks-dark text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <img
              src="/logo.svg"
              alt="Starbucks"
              className="w-12 h-12 mx-auto opacity-80"
            />
          </div>
          <p className="text-sm text-gray-400 mb-4">
            © 2025 Starbucks Coffee Company. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            본 페이지는 스타벅스 리워드 프로그램 소개를 위한 랜딩페이지입니다.
          </p>
        </div>
      </footer>
    </main>
  );
}
