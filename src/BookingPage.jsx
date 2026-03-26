import React, { useState } from 'react';
import './index.css';

function BookingPage({ onBack }) {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', date: '', time: '', notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const services = [
    { id: 'rehab', name: 'إعادة التأهيل الحركي', icon: '🦵' },
    { id: 'pain', name: 'إزالة الألم', icon: '✨' },
    { id: 'cupping', name: 'الحجامة الطبية', icon: '🥛' },
    { id: 'massage', name: 'التدليك الاسترخائي', icon: '💆' }
  ];

  const timeSlots = [
    '9:00 صباحاً', '9:30 صباحاً', '10:00 صباحاً', '10:30 صباحاً',
    '11:00 صباحاً', '11:30 صباحاً', '12:00 ظهراً', '12:30 ظهراً',
    '2:00 مساءً', '2:30 مساءً', '3:00 مساءً', '3:30 مساءً', '4:00 مساءً'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      console.log('بيانات الحجز:', formData);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 flex items-center justify-center p-4 md:p-6">
        <div className="backdrop-blur-2xl bg-white/70 border-2 border-white/80 rounded-3xl md:rounded-[40px] p-8 md:p-12 shadow-2xl text-center w-full max-w-lg">
          <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg animate-bounce">
            <span className="text-4xl md:text-5xl">✅</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3 md:mb-4">تم الحجز بنجاح!</h2>
          <p className="text-slate-600 text-base md:text-lg mb-4 md:mb-6">شكراً لك {formData.name}، تم استلام طلب حجزك بنجاح.</p>
          <div className="backdrop-blur-xl bg-white/60 rounded-2xl p-4 md:p-6 mb-4 md:mb-6 text-right">
            <div className="space-y-2 md:space-y-3">
              <div className="flex justify-between text-sm md:text-base"><span className="text-slate-500">الخدمة:</span><span className="font-bold text-slate-800">{services.find(s => s.id === formData.service)?.name}</span></div>
              <div className="flex justify-between text-sm md:text-base"><span className="text-slate-500">التاريخ:</span><span className="font-bold text-slate-800">{formData.date}</span></div>
              <div className="flex justify-between text-sm md:text-base"><span className="text-slate-500">الوقت:</span><span className="font-bold text-slate-800">{formData.time}</span></div>
              <div className="flex justify-between text-sm md:text-base"><span className="text-slate-500">الهاتف:</span><span className="font-bold text-slate-800" dir="ltr">{formData.phone}</span></div>
            </div>
          </div>
          <p className="text-slate-500 mb-4 md:mb-6 text-sm md:text-base">سنتواصل معك قريباً لتأكيد الموعد عبر الهاتف أو البريد الإلكتروني.</p>
          <div className="flex flex-col md:flex-row gap-3 justify-center">
            <a href="https://wa.me/213658876435" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl font-bold transition flex items-center justify-center gap-2 text-sm md:text-base">
              <span>💬</span>
              <span>تواصل عبر WhatsApp</span>
            </a>
            <button onClick={onBack} className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition text-sm md:text-base">العودة للرئيسية</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50" dir="rtl">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-400/30 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[150px]"></div>
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-purple-400/20 rounded-full blur-[120px]"></div>
      </div>

      <header className="relative z-50 backdrop-blur-2xl bg-white/70 border border-white/80 shadow-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="backdrop-blur-xl bg-white/70 border-2 border-cyan-400 text-cyan-600 px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl font-bold hover:bg-cyan-50 hover:shadow-xl transition text-sm md:text-base">↩️ عودة</button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl md:text-3xl">🪷</span>
              </div>
              <div className="text-center">
                <h1 className="text-lg md:text-2xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">عيادة الأمل</h1>
                <p className="text-xs text-slate-600 font-semibold">حجز موعد جديد</p>
              </div>
            </div>
            <div className="w-16 md:w-20"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">احجز موعدك الآن</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg">امتلئ النموذج وسنتواصل معك لتأكيد الموعد</p>
        </div>

        <form onSubmit={handleSubmit} className="backdrop-blur-2xl bg-white/70 border-2 border-white/80 rounded-3xl md:rounded-[40px] p-6 md:p-12 shadow-2xl space-y-6 md:space-y-8">
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2 md:gap-3">
              <span className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white text-lg md:text-xl">👤</span>
              المعلومات الشخصية
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-slate-700 font-bold mb-2 text-sm md:text-base">الاسم الكامل *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full backdrop-blur-xl bg-white/60 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition text-sm md:text-base" placeholder="اكتب اسمك الكامل" />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-2 text-sm md:text-base">رقم الهاتف *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full backdrop-blur-xl bg-white/60 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition text-sm md:text-base" placeholder="0658 87 64 35" dir="ltr" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-slate-700 font-bold mb-2 text-sm md:text-base">البريد الإلكتروني</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full backdrop-blur-xl bg-white/60 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition text-sm md:text-base" placeholder="example@gmail.com" dir="ltr" />
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <h3 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2 md:gap-3">
              <span className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-lg md:text-xl">🏥</span>
              اختيار الخدمة
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {services.map((service) => (
                <label key={service.id} className={`relative backdrop-blur-xl bg-white/60 border-2 rounded-xl md:rounded-2xl p-4 md:p-5 cursor-pointer transition-all duration-300 ${formData.service === service.id ? 'border-purple-500 bg-purple-50/50 shadow-lg shadow-purple-500/30' : 'border-cyan-300/50 hover:border-cyan-500 hover:shadow-lg'}`}>
                  <input type="radio" name="service" value={service.id} checked={formData.service === service.id} onChange={handleChange} required className="sr-only" />
                  <div className="flex items-center gap-3 md:gap-4">
                    <span className="text-3xl md:text-4xl">{service.icon}</span>
                    <span className="font-bold text-slate-800 text-base md:text-lg">{service.name}</span>
                  </div>
                  {formData.service === service.id && (<div className="absolute top-2 md:top-3 left-2 md:left-3 w-5 h-5 md:w-6 md:h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs md:text-sm">✓</div>)}
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <h3 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2 md:gap-3">
              <span className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-lg md:text-xl">📅</span>
              التاريخ والوقت
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-slate-700 font-bold mb-2 text-sm md:text-base">تاريخ الموعد *</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} className="w-full backdrop-blur-xl bg-white/60 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition text-sm md:text-base" />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-2 text-sm md:text-base">وقت الموعد *</label>
                <select name="time" value={formData.time} onChange={handleChange} required className="w-full backdrop-blur-xl bg-white/60 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition text-sm md:text-base">
                  <option value="">اختر الوقت المناسب</option>
                  {timeSlots.map((time) => (<option key={time} value={time}>{time}</option>))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <h3 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2 md:gap-3">
              <span className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-lg md:text-xl">📝</span>
              ملاحظات إضافية
            </h3>
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows="4" className="w-full backdrop-blur-xl bg-white/60 border-2 border-cyan-300/50 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition resize-none text-sm md:text-base" placeholder="أي معلومات إضافية تود مشاركتها..."></textarea>
          </div>

          <div className="pt-4 md:pt-6">
            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-3xl font-bold text-lg md:text-xl shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed glow-btn">
              {loading ? (<span className="flex items-center justify-center gap-2 md:gap-3"><span className="w-5 h-5 md:w-6 md:h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></span>جاري الإرسال...</span>) : ('✅ تأكيد حجز الموعد')}
            </button>
          </div>

          <div className="backdrop-blur-xl bg-cyan-50/50 border-2 border-cyan-300/50 rounded-2xl p-4 md:p-6 text-center">
            <p className="text-slate-600 font-medium mb-2 text-sm md:text-base">📞 للاستفسار المباشر، اتصل بنا على:</p>
            <p className="text-xl md:text-2xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent" dir="ltr">0658 87 64 35</p>
            <a href="https://wa.me/213658876435" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl font-bold transition flex items-center gap-2 mx-auto text-sm md:text-base">
              <span>💬</span>
              <span>أو تواصل عبر WhatsApp</span>
            </a>
          </div>
        </form>
      </main>

      <footer className="relative z-10 backdrop-blur-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-t border-white/80 py-6 md:py-8 text-center mt-8 md:mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="text-slate-600 font-semibold text-sm md:text-base">© 2024 جميع الحقوق محفوظة - عيادة الأمل</p>
          <p className="text-slate-500 text-xs md:text-sm mt-2">برج بوعريريج - الجزائر</p>
        </div>
      </footer>
    </div>
  );
}

export default BookingPage;