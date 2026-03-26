import React from 'react';
import './index.css';

function AboutPage({ onBack }) {
  // 💎 القيم والرؤية
  const clinicVision = {
    vision: "نسعى لريادة مجال العلاج الفيزيائي في الجزائر من خلال دمج الخبرة الطبية العالمية مع الرعاية الإنسانية المحلية.",
    mission: "تمكين كل مريض من استعادة حركته وجودة حياته عبر برامج علاجية مخصصة تعتمد على أحدث البروتوكولات العلمية.",
    values: [
      { title: "التميز السريري", desc: "نعتمد على التشخيص الدقيق والعلاج المبني على الأدلة العلمية." },
      { title: "الرعاية الشاملة", desc: "نتعامل مع المريض ككل متكامل، نراعي ظروفه الصحية والنفسية." },
      { title: "التطوير المستمر", desc: "نواكب أحدث التطورات في العلاج الفيزيائي عبر التدريب المستمر." },
      { title: "الثقة والشفافية", desc: "نبني علاقة علاجية قائمة على الصراحة والوضوح مع كل مريض." }
    ]
  };

  // 🏥 الخدمات التفصيلية - جميع الخدمات الـ 11
  const detailedServices = [
    { title: 'إعادة التأهيل الحركي', icon: '🦵', description: 'برامج متخصصة لاستعادة الحركة والمرونة بعد الإصابات والعمليات' },
    { title: 'إزالة الألم', icon: '✨', description: 'تقنيات متقدمة لتخفيف الآلام المزمنة والحادة بدون جراحة' },
    { title: 'الانزلاق الغضروفي', icon: '🦴', description: 'علاج hernie discale ببرنامج تأهيلي مخصص لتخفيف الضغط على الأعصاب' },
    { title: 'الروماتيزم', icon: '🌡️', description: 'علاج آلام المفاصل والتهابات الروماتيزم بتمارين وعلاجات طبيعية' },
    { title: 'تأهيل الكسور', icon: '🩹', description: 'استعادة الحركة والقوة بعد الكسور والعمليات العظمية' },
    { title: 'تأهيل الجلطات الدماغية', icon: '🧠', description: 'برامج إعادة تأهيل متخصصة لمرضى السكتة الدماغية لاستعادة الوظائف' },
    { title: 'تأهيل العجان', icon: '💜', description: 'تمارين كيجل وعلاج سلس البول وتقوية عضلات قاع الحوض' },
    { title: 'الأمراض العصبية', icon: '⚡', description: 'تأهيل مرضى الشلل الدماغي والأمراض العصبية لتحسين جودة الحياة' },
    { title: 'الأمراض التنفسية', icon: '🫁', description: 'تمارين تنفسية وإخراج البلغم لتحسين وظيفة الرئة' },
    { title: 'الحجامة الطبية', icon: '🥛', description: 'حجامة علاجية بأدوات معقمة وفق أعلى معايير السلامة' },
    { title: 'التدليك الاسترخائي', icon: '💆', description: 'تدليك علاجي لتخفيف التوتر وتحسين الدورة الدموية' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50" dir="rtl">
      
      {/* خلفية احترافية */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-br from-cyan-200/20 to-blue-200/20 rounded-full blur-[200px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-[200px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/50 shadow-sm sticky top-0">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="group flex items-center gap-2 text-slate-600 hover:text-cyan-600 font-medium transition-all">
              <span>←</span><span>عودة</span>
            </button>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🪷</span>
              </div>
              <div className="text-right">
                <h1 className="text-xl font-black bg-gradient-to-r from-slate-800 via-cyan-700 to-blue-700 bg-clip-text text-transparent">عيادة الأمل</h1>
                <p className="text-xs text-slate-500 font-medium">من نحن</p>
              </div>
            </div>
            <div className="w-16"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16">
        
        {/* 👩‍⚕️ معلومات الدكتورة */}
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-full mb-6">
            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-cyan-700">أهلاً بكم في عيادة الأمل</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-slate-800 via-cyan-700 to-blue-700 bg-clip-text text-transparent">
              الدكتورة بن عودية نوره
            </span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            <span className="text-cyan-500 text-xl">✦</span>
            <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
          </div>
          
          <p className="text-lg md:text-xl text-slate-600 font-medium mb-2">زوجة بالحاج</p>
          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">أخصائية العلاج الفيزيائي وإعادة التأهيل الحركي</p>
        </div>

        {/* 💎 الرؤية والرسالة */}
        <div className="mb-16 md:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="backdrop-blur-xl bg-white/80 border border-slate-200/50 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-xl">🔭</div>
                <h4 className="text-lg font-black text-slate-800">رؤيتنا</h4>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">{clinicVision.vision}</p>
            </div>

            <div className="backdrop-blur-xl bg-white/80 border border-slate-200/50 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-xl">🎯</div>
                <h4 className="text-lg font-black text-slate-800">رسالتنا</h4>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">{clinicVision.mission}</p>
            </div>
          </div>
        </div>

        {/* 💎 القيم الأساسية */}
        <div className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-black mb-3">
              <span className="bg-gradient-to-r from-slate-800 to-cyan-700 bg-clip-text text-transparent">قيمنا التي نعتز بها</span>
            </h3>
            <p className="text-slate-500 text-sm md:text-base">أساس نجاحنا والتزامنا تجاهكم</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {clinicVision.values.map((value, index) => (
              <div key={index} className="group backdrop-blur-xl bg-white/80 border border-slate-200/50 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-lg hover:border-cyan-300/50 transition-all duration-300">
                <h4 className="text-base md:text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  {value.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 🏥 الخدمات التفصيلية - جميع الخدمات الـ 11 */}
        <div className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-4xl font-black mb-3">
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-lg">
                خدماتنا التفصيلية
              </span>
            </h3>
            <p className="text-slate-500 text-sm md:text-base">نقدم 11 خدمة متخصصة لتلبية احتياجاتكم</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {detailedServices.map((service, index) => (
              <div 
                key={index}
                className="backdrop-blur-xl bg-white/80 border border-slate-200/50 rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-2 transition-all duration-300 text-right"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 flex items-center justify-center shadow-lg text-2xl">
                    {service.icon}
                  </div>
                  <h4 className="text-base md:text-lg font-bold text-slate-800">{service.title}</h4>
                </div>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 📞 معلومات الاتصال */}
        <div className="backdrop-blur-xl bg-white/80 border-2 border-slate-200/50 rounded-3xl md:rounded-[40px] p-6 md:p-10 shadow-sm mb-12">
          <h3 className="text-xl md:text-2xl font-black text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">📞 معلومات الاتصال</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl">📍</div>
              <p className="text-sm md:text-base text-slate-700 font-bold">العنوان</p>
              <a href="https://maps.app.goo.gl/XxZ7p5hzKo42sfyk9" target="_blank" rel="noopener noreferrer" className="text-xs md:text-sm text-cyan-600 hover:underline">برج بوعريريج - حي 1008 مشروع 57</a>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">📱</div>
              <p className="text-sm md:text-base text-slate-700 font-bold">الهاتف</p>
              <a href="tel:0658876435" className="text-xs md:text-sm text-cyan-600 hover:underline" dir="ltr">0658 87 64 35</a>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">✉️</div>
              <p className="text-sm md:text-base text-slate-700 font-bold">البريد الإلكتروني</p>
              <a href="mailto:pedi93@gmail.com" className="text-xs md:text-sm text-cyan-600 hover:underline">pedi93@gmail.com</a>
            </div>
          </div>
        </div>

        {/* زر الحجز */}
        <div className="text-center">
          <p className="text-slate-600 text-base md:text-lg mb-6">هل أنت مستعد لبدء رحلة التعافي؟</p>
          <button 
            onClick={() => onBack()} 
            className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white px-8 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-3xl font-bold text-lg md:text-xl shadow-xl hover:shadow-cyan-500/50 hover:scale-105 transition w-full md:w-auto"
          >
            📞 احجز موعدك الآن
          </button>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 backdrop-blur-xl bg-white/80 border-t border-slate-200/50 py-8 text-center mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          {/* روابط التواصل الاجتماعي */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <a href="https://www.facebook.com/profile.php?id=100086751373694" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition" title="Facebook">
              <span className="text-lg font-bold">f</span>
            </a>
            <a href="https://www.instagram.com/cabinet_el_amel_reeducation" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition" title="Instagram">
              <span className="text-lg">📷</span>
            </a>
            <a href="https://wa.me/213658876435" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition" title="WhatsApp">
              <span className="text-lg">💬</span>
            </a>
          </div>
          
          <p className="text-slate-600 font-semibold text-sm md:text-base">© 2024 جميع الحقوق محفوظة - عيادة الأمل</p>
          <p className="text-slate-500 text-xs md:text-sm mt-2">برج بوعريريج - الجزائر</p>
        </div>
      </footer>
    </div>
  );
}

export default AboutPage;