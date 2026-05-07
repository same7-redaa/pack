import React from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Star, Plus, ShieldCheck, Box, Truc, Factory, ArrowLeft, PackageCheck, Droplet, Menu, X } from 'lucide-react';

// --- Assets --- (Using curated Unsplash images for the luxury industrial feel)
const BOX_MOCKUP = "https://images.unsplash.com/photo-1595166296766-31952a1dce92?auto=format&fit=crop&q=80&w=1000"; // A nice aesthetic cardboard box
const CIRCULAR_IMAGES = [
  "/photo1.svg",
  "/photo2.svg",
  "/photo3.svg",
  "/photo4.svg",
  "/photo5.svg",
  "/photo6.svg"
];

const SERVICES = [
  { id: 1, title: 'الصناديق المضلعة', sub: 'كرتون مضلع عالي المتانة', desc: 'حلول كرتون مضلع عالية المتانة مصممة لحماية ونقل البضائع بأمان.', rating: 9.8, img: CIRCULAR_IMAGES[0] },
  { id: 2, title: 'التغليف المخصص', sub: 'تصميم هيكلي عصري', desc: 'تصميم هيكلي مخصص للتغليف يرتقي بعلامتك التجارية لمستويات جديدة.', rating: 9.5, img: CIRCULAR_IMAGES[1] },
  { id: 3, title: 'طباعة الأوفست', sub: 'جودة ألوان استثنائية', desc: 'ألوان زاهية وتفاصيل دقيقة بجودة صناعية عالية تعكس فخامة منتجك.', rating: 9.9, img: CIRCULAR_IMAGES[2] },
  { id: 4, title: 'التغليف الصناعي', sub: 'للأوزان والأحمال الثقيلة', desc: 'أنظمة تغليف شديدة التحمل للتطبيقات الصناعية الثقيلة والمعقدة.', rating: 9.6, img: CIRCULAR_IMAGES[3] },
  { id: 5, title: 'المنصات والصواني', sub: 'تخزين وتوزيع مثالي', desc: 'حلول تخزين وتوزيع بكفاءة قصوى تناسب مختلف خطوط الإنتاج واللوجستيات.', rating: 9.4, img: CIRCULAR_IMAGES[4] },
  { id: 6, title: 'التغليف الواقي', sub: 'حماية متقدمة ضد الصدمات', desc: 'توسيد داخلي وقوالب حماية تمنع أي تلف للبضائع الحساسة أثناء النقل.', rating: 9.7, img: CIRCULAR_IMAGES[5] },
];

const FEATURES = [
  { icon: Factory, title: '+25 عاماً من الخبرة', desc: 'ريادة في صناعة التغليف وتاريخ حافل بالثقة والتطور.' },
  { icon: Box, title: 'طاقة إنتاجية ضخمة', desc: 'مرافق متطورة قادرة على تلبية أضخم الطلبات التجارية.' },
  { icon: ShieldCheck, title: 'مراقبة جودة فائقة', desc: 'اختبارات صارمة في كل مرحلة لضمان متانة لا تُضاهى.' },
  { icon: PackageCheck, title: 'تصنيع مخصص', desc: 'نبتكر حلولاً بمقاسات ومواصفات دقيقة تناسب منتجك.' },
];

const heroImages = ["/photo1.svg", "/photo2.svg", "/photo3.svg", "/photo4.svg", "/photo5.svg", "/photo6.svg"];

function TiltCard({ service, idx }: { service: any, idx: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative h-full perspective-[1200px]">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative p-8 rounded-none group flex flex-col-reverse sm:flex-row items-center gap-8 h-full w-full cursor-pointer hover:shadow-2xl hover:shadow-brand-cardboard/20 transition-all duration-500 overflow-visible border-none bg-transparent"
      >
        {/* pop.png Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none rounded-none overflow-hidden flex items-center justify-center border-none bg-transparent">
          <img 
            src="/pop.png" 
            alt="Service Background" 
            className="w-full h-full object-fill"
          />
        </div>

        <div 
          style={{ transform: "translateZ(60px)" }}
          className="flex-1 flex flex-col text-center sm:text-right pointer-events-none z-10"
        >
          <h3 className="text-2xl font-extrabold text-brand-dark mb-2">{service.title}</h3>
          <p className="text-sm font-bold text-brand-cardboard mb-4">{service.sub}</p>
          <p className="text-sm text-brand-ink/70 leading-relaxed font-medium">
            {service.desc}
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.3, rotate: -25, x: 40 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: idx * 0.15 + 0.3, type: "spring", stiffness: 150, damping: 15 }}
          style={{ transform: "translateZ(100px)" }}
          className="w-44 h-44 md:w-52 md:h-52 relative flex-shrink-0 pointer-events-none"
        >
          {/* Subtle glowing orb behind the image on hover */}
          <div className="absolute inset-0 bg-brand-cardboard/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <motion.img 
            src={service.img} 
            alt={service.title} 
            whileInView={{ y: [-6, 6, -6] }}
            viewport={{ margin: "200px" }}
            transition={{ repeat: Infinity, duration: 4 + (idx % 2), ease: "easeInOut" }}
            className="w-full h-full object-contain transform group-hover:scale-125 group-hover:rotate-6 transition-transform duration-500 relative z-20 will-change-transform" 
          />
        </motion.div>
        
        {/* Rating Badge */}
        <div 
          style={{ transform: "translateZ(40px)" }}
          className="absolute top-4 left-4 z-30 inline-flex items-center gap-1 bg-white/90 backdrop-blur-md text-brand-dark px-3 py-1.5 rounded-none text-xs font-bold shadow-lg"
        >
          <Star size={14} className="fill-yellow-500 text-yellow-500" />
          {service.rating}
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = React.useState(true);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  React.useEffect(() => {
    const splashTimer = setTimeout(() => setShowSplash(false), 4500);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);

    return () => {
      clearTimeout(splashTimer);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, [heroImages.length]);

  return (
    <div className="relative min-h-screen text-brand-ink font-sans selection:bg-brand-cardboard selection:text-white overflow-x-hidden">
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-brand-dark flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Logo/Text */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="absolute top-[20%] text-center w-full z-20"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-widest uppercase">
                Pack<span className="text-brand-cardboard">Tech</span>
              </h1>
              <p className="text-white/50 tracking-[0.3em] text-sm mt-2 font-light">PREMIUM PACKAGING</p>
              
              <div className="mt-8 w-32 h-1 bg-white/10 mx-auto rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="absolute inset-0 w-full h-full bg-brand-cardboard"
                />
              </div>
            </motion.div>
            
            {/* Infinite Conveyor Belt Slider */}
            {/* Perfect Fast Infinite Marquee */}
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-[300px] sm:h-[400px] flex items-center overflow-hidden">
              <motion.div 
                initial={{ x: "100vw" }}
                animate={{ x: "-200vw" }}
                transition={{ duration: 9, ease: "linear" }} // Smooth, readable, constant stream
                className="flex items-center gap-16 sm:gap-24 w-max"
              >
                {[...heroImages, ...heroImages, ...heroImages, ...heroImages].map((src, i) => (
                  <div key={i} className="flex-shrink-0 flex justify-center">
                    <img 
                      src={src} 
                      alt="Box Stream" 
                      className="w-40 h-40 sm:w-64 sm:h-64 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                    />
                  </div>
                ))}
              </motion.div>
              
              {/* Cinematic Edge Fades (Vignette for Roulette) */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-brand-dark pointer-events-none z-10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Blobs (Static to prevent GPU lag) */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-brand-bg">
        <div className="absolute top-[-15%] -left-[10%] w-[60%] h-[60%] rounded-full bg-brand-beige/50 blur-[130px]" />
        <div className="absolute top-[20%] -right-[15%] w-[50%] h-[50%] rounded-full bg-brand-cardboard/20 blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[10%] w-[70%] h-[70%] rounded-full bg-brand-off blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <motion.div 
              initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
              className="w-10 h-10 bg-brand-cardboard rounded-none flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-cardboard/30"
            >
              P
            </motion.div>
            <span className="text-xl font-bold tracking-tight text-brand-dark">باك تك</span>
          </div>
          
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-dark/80">
            {['الرئيسية', 'الخدمات', 'عن الشركة', 'المعرض', 'تواصل معنا'].map((item) => (
              <li key={item} className="hover:text-brand-cardboard cursor-pointer transition-colors hover:-translate-y-0.5 transform duration-200">{item}</li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <button className="btn-primary py-2 px-5 text-sm">
              طلب تسعير
            </button>
          </div>

          <button className="md:hidden text-brand-dark" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-8">
        <div className="w-full lg:w-1/2 text-center lg:text-right z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl/tight font-extrabold text-brand-dark mb-6 tracking-tight">
              حلول تغليف صناعية <br className="hidden lg:block"/>
              تحمي منتجاتك وتُبرز <span className="text-brand-cardboard">علامتك التجارية</span>
            </h1>
            <p className="text-lg lg:text-xl text-brand-ink/70 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              تقدم باك تك مصر كراتين مضلعة عالية الجودة، حلول تغليف مخصصة، صناديق صناعية، وخدمات طباعة فاخرة للمصانع والشركات الرائدة.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="btn-primary w-full sm:w-auto text-lg">
                اطلب عرض سعر
              </button>
              <button className="btn-secondary w-full sm:w-auto text-lg">
                استعرض خدماتنا
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative h-[320px] sm:h-[450px] shrink-0">
          {/* Floating 3D Box Effect with Transparent Image Slider */}
          <motion.div 
            animate={{ y: [-15, 15, -15] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full h-full max-w-[300px] sm:max-w-[450px] flex items-center justify-center"
          >
            {heroImages.map((src, idx) => {
              const isActive = idx === currentImageIndex;
              const isNext = idx === (currentImageIndex + 1) % heroImages.length;
              const isPrev = idx === (currentImageIndex + heroImages.length - 1) % heroImages.length;

              let x: string | number = 0;
              let rotate = 0;
              let scale = 0.5;
              let opacity = 0;
              let zIndex = 0;

              if (isActive) {
                x = 0; rotate = 0; scale = 1; opacity = 1; zIndex = 20;
              } else if (isNext) {
                x = '35%'; rotate = 12; scale = 0.75; opacity = 0.3; zIndex = 10;
              } else if (isPrev) {
                x = '-35%'; rotate = -12; scale = 0.75; opacity = 0.3; zIndex = 10;
              }

              // Custom size tweak: Make photo1 smaller
              if (idx === 0) {
                scale = scale * 0.8;
              }

              return (
                <motion.img 
                  key={src}
                  src={src} 
                  alt="Premium Industrial Box" 
                  initial={false}
                  animate={{ 
                    scale, opacity, x, y: isActive ? 0 : -40, rotate, zIndex
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute w-full h-full object-contain will-change-transform"
                />
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Separator Line */}
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 opacity-80 pointer-events-none -mt-4 mb-4 z-20 relative">
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full h-4 md:h-6 origin-right"
        >
          <svg viewBox="0 0 1000 20" preserveAspectRatio="none" className="w-full h-full drop-shadow-sm">
            <path d="M0,10 L15,4 L35,16 L50,5 L75,18 L90,2 L110,14 L125,6 L150,19 L165,3 L185,15 L200,8 L225,17 L240,2 L260,14 L275,6 L300,18 L315,5 L335,16 L350,3 L375,19 L390,7 L410,15 L425,2 L450,18 L465,6 L485,15 L500,3 L525,19 L540,8 L560,14 L575,2 L600,17 L615,5 L635,16 L650,4 L675,18 L690,3 L710,15 L725,8 L750,19 L765,6 L785,14 L800,2 L825,18 L840,5 L860,17 L875,3 L900,19 L915,7 L935,14 L950,2 L975,18 L990,6 L1000,12 L1000,20 L0,20 Z" 
                  fill="currentColor" 
                  className="text-brand-cardboard/20"
            />
            <path d="M0,10 L15,4 L35,16 L50,5 L75,18 L90,2 L110,14 L125,6 L150,19 L165,3 L185,15 L200,8 L225,17 L240,2 L260,14 L275,6 L300,18 L315,5 L335,16 L350,3 L375,19 L390,7 L410,15 L425,2 L450,18 L465,6 L485,15 L500,3 L525,19 L540,8 L560,14 L575,2 L600,17 L615,5 L635,16 L650,4 L675,18 L690,3 L710,15 L725,8 L750,19 L765,6 L785,14 L800,2 L825,18 L840,5 L860,17 L875,3 L900,19 L915,7 L935,14 L950,2 L975,18 L990,6 L1000,12" 
                  fill="none" 
                  stroke="currentColor" 
                  className="text-brand-cardboard"
                  strokeWidth="2" 
                  strokeLinejoin="miter" 
            />
          </svg>
        </motion.div>
      </div>

      {/* Top List / Services Section (Mimicking the food cards) */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl font-extrabold text-brand-dark mb-4"
          >
            أبرز خدماتنا
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-brand-cardboard font-semibold text-lg"
          >
            نصنع الجودة التي تستحقها منتجاتك
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16">
          {SERVICES.map((service, idx) => (
            <TiltCard key={service.id} service={service} idx={idx} />
          ))}
        </div>
      </section>

      {/* ISO Certified Badge Banner */}
      <section className="py-12 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-none bg-gradient-to-r from-brand-dark to-brand-cardboard p-8 lg:p-12 text-center text-brand-bg relative overflow-hidden shadow-2xl shadow-brand-cardboard/40"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-none -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-none bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 mb-2">
              <ShieldCheck size={40} className="text-brand-beige" />
            </div>
            <h2 className="text-3xl font-bold">ISO Certified Company</h2>
            <p className="text-brand-off/80 font-medium text-lg max-w-lg">
              نضمن تطبيق أعلى المعايير العالمية في تصنيع التغليف الصناعي، لتقديم جودة مستدامة وموثوقة لعملائنا في كافة القطاعات.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us - Split Layout */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="text-4xl font-extrabold text-brand-dark mb-6"
            >
              لماذا تعتبر باك تك الشريك الصناعي الأول؟
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-lg text-brand-ink/70 mb-10 leading-relaxed font-medium"
            >
              نحن لا نصنع كراتين فقط، بل نصمم حلولاً بنيوية تحمي أصولك وتدعم سلاسل الإمداد الخاصة بك بأقصى درجات الكفاءة والمتانة.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * idx }}
                  className="bg-white/50 backdrop-blur-sm p-6 rounded-none border border-brand-cardboard/10 hover:border-brand-cardboard/30 transition-colors shadow-sm"
                >
                  <feat.icon size={28} className="text-brand-cardboard mb-4" />
                  <h4 className="text-xl font-bold text-brand-dark mb-2">{feat.title}</h4>
                  <p className="text-sm text-brand-ink/60 leading-relaxed font-medium text-balance">{feat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="relative rounded-none overflow-hidden shadow-2xl glass-card border-none"
            >
              <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1000" alt="Factory Interior" className="w-full h-full object-cover min-h-[500px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent flex flex-col justify-end p-8">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-none p-6 text-white inline-block w-max">
                  <div className="text-4xl font-black mb-1">10M+</div>
                  <div className="text-sm font-medium text-brand-bg/80">عبوة مصنعة شهرياً</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Minimal Footer CTA */}
      <section className="py-24 px-6 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-8">جاهزون لتطوير حلول التغليف الخاصة بك؟</h2>
        <button className="btn-primary px-10 py-5 text-xl inline-flex items-center gap-3">
          تواصل معنا الآن
          <ArrowLeft size={24} />
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-brand-off py-16 px-6 lg:px-12 rounded-none mt-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-cardboard/20 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 relative z-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-cardboard rounded-none flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">باك تك</span>
            </div>
            <p className="text-brand-off/60 leading-relaxed font-medium mb-6">
              الشركة الرائدة في مصر لصناعة التغليف والكرتون المضلع. نقدم حلولاً متكاملة لحماية منتجاتك بأعلى معايير الجودة العالمية.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-16 lg:gap-24">
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">روابط سريعة</h4>
              <ul className="space-y-4 text-brand-off/70 font-medium">
                <li><a href="#" className="hover:text-brand-beige transition-colors">الرئيسية</a></li>
                <li><a href="#" className="hover:text-brand-beige transition-colors">خدماتنا الصناعية</a></li>
                <li><a href="#" className="hover:text-brand-beige transition-colors">عن المصنع</a></li>
                <li><a href="#" className="hover:text-brand-beige transition-colors">الشهادات والاعتمادات</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">تواصل معنا</h4>
              <ul className="space-y-4 text-brand-off/70 font-medium">
                <li>المنطقة الصناعية، القاهرة، مصر</li>
                <li dir="ltr" className="text-right">+20 123 456 7890</li>
                <li>info@packtecheg.com</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-16 pt-8 text-center text-sm text-brand-off/40 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
          <p>© {new Date().getFullYear()} باك تك للتغليف والصناعات. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
             <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
             <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
