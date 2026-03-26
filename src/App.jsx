import React, { useState } from 'react';
import './index.css';
import BookingPage from './BookingPage';
import AboutPage from './AboutPage';

// ✅ استيراد الصور
import logoImg from './images/logo.jpg';
import rehabImg from './images/rehab.jpg';
import painImg from './images/pain.jpg';
import cuppingImg from './images/cupping.jpg';
import massageImg from './images/massage.jpg';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  if (currentPage === 'booking') {
    return <BookingPage onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'about') {
    return <AboutPage onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50" dir="rtl">
      
      {/* خلفية مضيئة */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-400/30 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[150px]"></div>
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-purple-400/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 backdrop-blur-2xl bg-white/70 border border-white/80 shadow-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-3">
              {/* ✅ الشعار - مربع أكبر */}
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden border-2 border-white/50">
                <img src={logoImg} alt="شعار عيادة الأمل" className="w-full h-full object-cover" />
              </div>
              <div className="text-center">
                <h1 className="text-xl md:text-3xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  عيادة الأمل
                </h1>
                <p className="text-xs md:text-sm text-slate-600 font-semibold mt-1">مركز العلاج الفيزيائي وإعادة التأهيل</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-8 md:mb-16">
          
          {/* عناصر زخرفية */}
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="h-[2px] w-12 md:w-20 bg-gradient-to-l from-cyan-400 to-transparent"></div>
            <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full rotate-45"></div>
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full"></div>
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full"></div>
            <div className="h-[2px] w-12 md:w-20 bg-gradient-to-r from-purple-400 to-transparent"></div>
          </div>

          {/* العنوان الرئيسي */}
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black leading-snug mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
              تعافى برفاهية واحترافية
            </span>
          </h2>
          
          {/* نجوم زخرفية */}
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
            <span className="text-cyan-400 text-2xl md:text-4xl">✦</span>
            <span className="text-blue-400 text-xl md:text-3xl">✦</span>
            <span className="text-purple-400 text-2xl md:text-4xl">✦</span>
          </div>

          {/* اسم الدكتورة */}
          <div className="mb-6 md:mb-8">
            <p className="text-2xl md:text-4xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
              الدكتورة بن عودية نوره
            </p>
            <p className="text-sm md:text-base text-slate-500 font-medium">زوجة بالحاج - أخصائية العلاج الفيزيائي وإعادة التأهيل الحركي</p>
          </div>

          {/* الأزرار */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('booking')}
              className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white px-8 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-3xl font-bold text-lg md:text-xl shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition glow-btn"
            >
              📞 احجز موعدك الآن
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="backdrop-blur-xl bg-white/70 border-2 border-cyan-400 text-cyan-600 px-8 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-3xl font-bold text-lg md:text-xl hover:bg-cyan-50 hover:shadow-xl hover:scale-105 transition"
            >
              تعرف علينا
            </button>
          </div>
          
        </div>

        {/* Services Title */}
        <div className="mb-6 md:mb-12 text-center">
          <h3 className="text-2xl md:text-4xl font-black mb-2 md:mb-4">
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-lg">
              خدماتنا المتميزة
            </span>
          </h3>
          <p className="text-slate-600 text-sm md:text-lg font-medium px-4">نقدم أفضل خدمات العلاج الفيزيائي وإعادة التأهيل</p>
        </div>

        {/* Services Grid - صور أكبر وتملأ المربعات */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          
          {/* Service 1: إعادة التأهيل */}
          <div className="group relative backdrop-blur-2xl bg-gradient-to-br from-white/70 to-cyan-100/30 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl hover:shadow-cyan-500/40 hover:-translate-y-4 transition-all duration-300 glow-soft-card">
            <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-2 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 overflow-hidden border-2 border-cyan-300/30">
              <img src={rehabImg} alt="إعادة التأهيل" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xs font-bold text-slate-800 text-center mb-1">إعادة التأهيل الحركي</h3>
            <p className="text-xs text-slate-600 text-center mb-2">استعادة الحركة</p>
            <button onClick={() => setCurrentPage('booking')} className="w-full py-1.5 md:py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition text-xs">ابدأ الآن</button>
          </div>

          {/* Service 2: إزالة الألم */}
          <div className="group relative backdrop-blur-2xl bg-gradient-to-br from-white/70 to-teal-100/30 border-2 border-teal-300/50 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl hover:shadow-teal-500/40 hover:-translate-y-4 transition-all duration-300 glow-soft-card">
            <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-2 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 overflow-hidden border-2 border-teal-300/30">
              <img src={painImg} alt="إزالة الألم" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xs font-bold text-slate-800 text-center mb-1">إزالة الألم</h3>
            <p className="text-xs text-slate-600 text-center mb-2">بدون جراحة</p>
            <button onClick={() => setCurrentPage('booking')} className="w-full py-1.5 md:py-2 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold shadow-lg hover:shadow-teal-500/50 hover:scale-105 transition text-xs">ابدأ الآن</button>
          </div>

          {/* Service 3: الحجامة الطبية */}
          <div className="group relative backdrop-blur-2xl bg-gradient-to-br from-white/70 to-purple-100/30 border-2 border-purple-300/50 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl hover:shadow-purple-500/40 hover:-translate-y-4 transition-all duration-300 glow-soft-card">
            <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-2 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 overflow-hidden border-2 border-purple-300/30">
              <img src={cuppingImg} alt="الحجامة الطبية" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xs font-bold text-slate-800 text-center mb-1">الحجامة الطبية</h3>
            <p className="text-xs text-slate-600 text-center mb-2">علاج تقليدي</p>
            <button onClick={() => setCurrentPage('booking')} className="w-full py-1.5 md:py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition text-xs">ابدأ الآن</button>
          </div>

          {/* Service 4: التدليك الاسترخائي */}
          <div className="group relative backdrop-blur-2xl bg-gradient-to-br from-white/70 to-indigo-100/30 border-2 border-indigo-300/50 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-4 transition-all duration-300 glow-soft-card">
            <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-2 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 overflow-hidden border-2 border-indigo-300/30">
              <img src={massageImg} alt="التدليك الاسترخائي" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xs font-bold text-slate-800 text-center mb-1">التدليك الاسترخائي</h3>
            <p className="text-xs text-slate-600 text-center mb-2">تخفيف التوتر</p>
            <button onClick={() => setCurrentPage('booking')} className="w-full py-1.5 md:py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold shadow-lg hover:shadow-indigo-500/50 hover:scale-105 transition text-xs">ابدأ الآن</button>
          </div>

        </div>

        {/* رابط الخدمات الكاملة */}
        <div className="text-center mt-6 md:mt-8">
          <button 
            onClick={() => setCurrentPage('about')}
            className="text-cyan-600 hover:text-cyan-700 font-bold text-sm hover:underline transition"
          >
            عرض جميع الخدمات التفصيلية ←
          </button>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 backdrop-blur-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-t border-white/80 py-6 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-4 md:mb-8">
            
            {/* العمود 1 */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 md:gap-3 mb-2 md:mb-4">
                {/* ✅ شعار مربع في الفوتر */}
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden border-2 border-white/50">
                  <img src={logoImg} alt="شعار عيادة الأمل" className="w-full h-full object-cover" />
                </div>
                <span className="text-lg md:text-2xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">عيادة الأمل</span>
              </div>
              <p className="text-slate-600 font-medium text-xs md:text-base">مركز العلاج الفيزيائي وإعادة التأهيل</p>
            </div>

            {/* العمود 2 - التواصل والسوشيال ميديا */}
            <div className="text-center space-y-2">
              <h4 className="text-sm font-bold text-slate-700">📞 تواصل معنا</h4>
              
              <div className="flex items-center justify-center gap-2 text-slate-600 text-xs">
                <span>📍</span>
                <a href="https://maps.app.goo.gl/XxZ7p5hzKo42sfyk9" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:underline">برج بوعريريج</a>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-slate-600 text-xs" dir="ltr">
                <span>📱</span>
                <a href="tel:0658876435" className="text-cyan-600 hover:underline">0658 87 64 35</a>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-slate-600 text-xs">
                <span>✉️</span>
                <a href="mailto:pedi93@gmail.com" className="text-cyan-600 hover:underline">pedi93@gmail.com</a>
              </div>
              
              {/* روابط التواصل الاجتماعي */}
              <div className="flex items-center justify-center gap-2 pt-2">
                <a href="https://www.facebook.com/profile.php?id=100086751373694" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white text-sm transition hover:scale-110" title="Facebook">f</a>
                <a href="https://www.instagram.com/cabinet_el_amel_reeducation" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm transition hover:scale-110" title="Instagram">📷</a>
                <a href="https://wa.me/213658876435" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white text-sm transition hover:scale-110" title="WhatsApp">💬</a>
              </div>
              
            </div>

            {/* العمود 3 */}
            <div className="text-center">
              <h4 className="text-sm font-bold text-slate-700 mb-1">🕐 ساعات العمل</h4>
              <p className="text-slate-600 text-xs">السبت إلى الخميس</p>
              <p className="text-slate-500 text-xs">9:00 - 16:30</p>
            </div>
            
          </div>
          
          {/* حقوق النشر */}
          <div className="border-t border-white/60 pt-3 text-center">
            <p className="text-slate-600 font-semibold text-xs md:text-sm">
              © 2024 عيادة الأمل - جميع الحقوق محفوظة
            </p>
          </div>
        </div>
      </footer>

      {/* زر WhatsApp العائم */}
      <a
        href="https://wa.me/213658876435"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 left-4 z-50 bg-green-500 hover:bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition"
        title="WhatsApp"
      >
        <span className="text-xl">💬</span>
      </a>

    </div>
  );
}

export default App;