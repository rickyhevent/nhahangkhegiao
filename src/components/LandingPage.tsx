import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Check, 
  ChevronRight, 
  Globe, 
  Instagram, 
  Mail, 
  MapPin, 
  Menu, 
  Phone, 
  Plus, 
  ShieldCheck, 
  Star, 
  Users, 
  X,
  Sparkles,
  Zap,
  Target,
  Layout,
  MessageSquare
} from 'lucide-react';

// --- DATA ---

const IMAGES = {
  hero: "https://ga38.vn/wp-content/uploads/2026/04/e03dffa8-11f8-4199-b853-ecd0a66775d3.jpg",
  studio1: "https://ga38.vn/wp-content/uploads/2025/10/DSC04889-2048x1365.jpg",
  studio2: "https://ga38.vn/wp-content/uploads/2025/10/DSC05115-2048x1365.jpg",
  studio3: "https://ga38.vn/wp-content/uploads/2025/10/DSC05234-2048x1365.jpg",
  studio4: "https://ga38.vn/wp-content/uploads/2025/10/DSC05146-2048x1365.jpg",
  logo: "https://ga38.vn/wp-content/uploads/2025/09/BASIL-v2.png"
};

const PAIN_POINTS = [
  {
    title: "Branding mờ nhạt",
    description: "Doanh nghiệp của bạn thiếu bản sắc riêng, bị chìm nghỉm giữa hàng ngàn đối thủ cạnh tranh.",
    icon: <Target className="w-10 h-10 text-brand-gold" />
  },
  {
    title: "Không gian thiếu cảm hứng",
    description: "Văn phòng hoặc cửa hàng truyền thống nhàm chán, không phản ánh đúng đẳng cấp thương hiệu.",
    icon: <Layout className="w-10 h-10 text-brand-gold" />
  },
  {
    title: "Chi phí marketing cao nhưng hiệu quả thấp",
    description: "Đốt tiền quảng cáo mà không có nền tảng hình ảnh và trải nghiệm khách hàng vững chắc.",
    icon: <Zap className="w-10 h-10 text-brand-gold" />
  }
];

const SOLUTIONS = [
  {
    id: "01",
    title: "Định vị bản sắc độc bản",
    description: "Chúng tôi không chỉ thiết kế logo, chúng tôi kiến tạo câu chuyện thương hiệu đi sâu vào tâm trí khách hàng."
  },
  {
    id: "02",
    title: "Kiến trúc trải nghiệm",
    description: "Biến không gian vật lý thành công cụ chuyển đổi thầm lặng, nơi mỗi milimét đều phục vụ cảm xúc khách hàng."
  },
  {
    id: "03",
    title: "Tối ưu hóa đa nền tảng",
    description: "Từ không gian thực đến thế giới số, hình ảnh thương hiệu luôn đồng nhất, sang trọng và chuyên nghiệp."
  }
];

const BENEFITS = [
  {
    title: "Tăng 200% tỷ lệ chuyển đổi",
    value: "Thông qua trải nghiệm không gian và thị giác được tính toán khoa học."
  },
  {
    title: "Khẳng định đẳng cấp",
    value: "Nâng tầm vị thế doanh nghiệp trước đối tác và khách hàng thượng lưu."
  },
  {
    title: "Tiết kiệm 40% thời gian",
    value: "Quy trình trọn gói từ Brand Identity đến Interior Design chuyên nghiệp."
  }
];

const TESTIMONIALS = [
  {
    name: "Nguyễn Minh Anh",
    role: "CEO, High-End Boutique House",
    content: "GA38 đã thay đổi hoàn toàn cách khách hàng nhìn nhận về thương hiệu của chúng tôi. Không gian mới không chỉ đẹp mà còn mang lại doanh thu vượt kỳ vọng.",
    image: IMAGES.studio2
  },
  {
    name: "Trần Hoàng Nam",
    role: "Founder, Modern Creative Studio",
    content: "Sự tinh tế trong từng chi tiết branding mà GA38 thực hiện thực sự khác biệt. Họ hiểu khách hàng hơn cả chính chúng tôi.",
    image: IMAGES.studio3
  }
];

const FAQS = [
  {
    question: "Chi phí dịch vụ tại GA38 là bao nhiêu?",
    answer: "Chúng tôi thiết kế giải pháp linh hoạt dựa trên quy mô và yêu cầu cụ thể của từng doanh nghiệp. Liên hệ để nhận báo giá chi tiết."
  },
  {
    question: "Quy trình làm việc mất bao lâu?",
    answer: "Thông thường từ 4-12 tuần tùy thuộc vào độ phức tạp của dự án từ khâu branding đến thi công nội thất."
  },
  {
    question: "GA38 có cam kết kết quả không?",
    answer: "Chúng tôi cam kết về tính độc bản, chất lượng thẩm mỹ và sự đồng hành tối ưu hóa chuyển đổi cho đến khi khách hàng hài lòng."
  },
  {
    question: "Tôi có thể yêu cầu chỉ làm branding hoặc chỉ làm nội thất không?",
    answer: "Tất nhiên. Mặc dù giải pháp tổng thể là tối ưu nhất, GA38 vẫn cung cấp các gói dịch vụ tách biệt theo nhu cầu của bạn."
  }
];

// --- COMPONENTS ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-4 px-6 md:px-12 text-white' : 'bg-transparent py-8 px-6 md:px-12 text-brand-paper'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter serif italic">GA38</span>
          <div className="h-6 w-[1px] bg-white/20 mx-2 hidden md:block"></div>
          <span className="text-[10px] uppercase tracking-[0.2em] hidden md:block font-medium">Boutique Agency</span>
        </div>
        
        <div className="hidden md:flex items-center gap-12 font-medium text-xs uppercase tracking-widest">
          <a href="#about" className="hover:text-brand-gold transition-colors">Về chúng tôi</a>
          <a href="#solutions" className="hover:text-brand-gold transition-colors">Giải pháp</a>
          <a href="#work" className="hover:text-brand-gold transition-colors">Dự án</a>
          <a href="#contact" className="bg-brand-gold text-brand-ink px-6 py-2.5 rounded-full hover:bg-white transition-all transform hover:scale-105 active:scale-95">Liên hệ ngay</a>
        </div>

        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-ink z-[60] flex flex-col p-12"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-brand-paper" />
              </button>
            </div>
            <div className="flex flex-col gap-10 mt-20 text-3xl font-serif text-brand-paper">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Về chúng tôi</a>
              <a href="#solutions" onClick={() => setIsMobileMenuOpen(false)}>Giải pháp</a>
              <a href="#work" onClick={() => setIsMobileMenuOpen(false)}>Dự án</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Liên hệ</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-ink">
      <div className="absolute inset-0 opacity-60">
        <img 
          src={IMAGES.hero} 
          alt="GA38 Studio" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/80 via-transparent to-brand-ink"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-12 bg-brand-gold"></span>
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold">Elevating Spaces & Identity</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-serif text-white leading-[1.05] tracking-tight mb-8 italic">
            Kiến tạo vị thế độc bản <br /> 
            <span className="text-brand-gold">không gian & thương hiệu</span> 
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mb-12 leading-relaxed">
            Chúng tôi giúp các thương hiệu cao cấp tăng 200% tỷ lệ chuyển đổi khách hàng nhờ sự kết hợp hoàn hảo giữa bản sắc thị giác và kiến trúc trải nghiệm tinh tế.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-brand-gold text-brand-ink px-10 py-5 rounded-full font-semibold text-sm uppercase tracking-widest flex items-center justify-center gap-3 group hover:bg-white transition-all">
              Bắt đầu hành trình
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/20 text-white px-10 py-5 rounded-full font-semibold text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
              Xem dự án tiêu biểu
            </button>
          </div>

          <div className="mt-16 flex items-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-ink overflow-hidden">
                  <img src={IMAGES[`studio${i}` as keyof typeof IMAGES]} alt="Client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-brand-gold text-brand-gold" />)}
              </div>
              <p className="text-white/50 text-[10px] uppercase tracking-wider font-semibold">500+ Khách hàng cao cấp tin tưởng</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-12 hidden md:block">
        <div className="vertical-text text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold flex items-center gap-4">
          <span>Scroll to explore</span>
          <div className="h-12 w-[1px] bg-white/30"></div>
        </div>
      </div>
    </section>
  );
};

const PainPoints = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-brand-paper" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif italic mb-8 mb-8 leading-tight">
              Bạn đang gặp khó khăn <br /> trong việc <span className="text-brand-gold">định vị sự khác biệt?</span>
            </h2>
            <p className="text-brand-ink/60 text-lg mb-12 font-light leading-relaxed">
              Trong thị trường bão hòa, một thiết kế đẹp là không đủ. Bạn cần một chiến lược trải nghiệm gắn liền với cảm xúc khách hàng.
            </p>
            <div className="space-y-10">
              {PAIN_POINTS.map((point, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="flex gap-6"
                >
                  <div className="mt-1">{point.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">{point.title}</h3>
                    <p className="text-brand-ink/50 leading-relaxed">{point.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img src={IMAGES.studio1} alt="Pain Point Visualization" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-2xl hidden md:block max-w-xs shadow-xl border-brand-gold/20">
              <p className="text-brand-ink italic font-serif text-xl mb-4">"Cái đẹp thực sự đến từ sự thấu hiểu tâm lý khách hàng."</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-white font-bold">G</div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">GA38 Creative</p>
                  <p className="text-[10px] text-brand-ink/50">Chief Architect</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Solutions = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-white" id="solutions">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Our Approach</span>
          <h2 className="text-4xl md:text-6xl font-serif italic mb-6">Giải pháp trọn gói từ GA38</h2>
          <p className="text-brand-ink/50 text-lg max-w-2xl mx-auto font-light">
            Chúng tôi kết hợp Branding, Interior và Technology để tạo ra hệ sinh thái thương hiệu bền vững.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SOLUTIONS.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-12 border border-brand-ink/10 rounded-3xl group hover:bg-brand-ink hover:text-brand-paper transition-all duration-500 flex flex-col items-center text-center"
            >
              <span className="text-6xl font-serif italic text-brand-gold/20 group-hover:text-brand-gold/40 mb-8 transition-colors">{item.id}</span>
              <h3 className="text-2xl font-serif font-semibold mb-6">{item.title}</h3>
              <p className="text-brand-ink/50 group-hover:text-brand-paper/50 leading-relaxed mb-8">{item.description}</p>
              <button className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-brand-gold group-hover:text-white mt-auto">
                Tìm hiểu thêm <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="py-24 bg-brand-ink text-brand-paper overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
        <div className="text-[200px] font-serif italic whitespace-nowrap animate-pulse translate-x-10 translate-y-20">
          CONVERSION MATTERS
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16 relative z-10">
        {BENEFITS.map((item, i) => (
          <div key={i} className="text-center border-l border-white/10 pl-10 first:border-0 first:pl-0">
            <h3 className="text-4xl md:text-5xl font-serif italic text-brand-gold mb-4">{item.title}</h3>
            <p className="text-sm uppercase tracking-widest text-white/50 leading-loose">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ComparisonSection = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-brand-paper overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif italic mb-8">Tại sao chọn <span className="text-brand-gold">GA38?</span></h2>
              <p className="text-brand-ink/60 font-light text-lg">Chúng tôi không chỉ là đơn vị thực thi, chúng tôi là đối tác chiến lược trong sự tăng trưởng của bạn.</p>
            </div>
            
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-brand-ink/5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-ink text-white font-serif italic">
                    <th className="p-6">Đặc điểm</th>
                    <th className="p-6 text-center">Giải pháp cũ</th>
                    <th className="p-6 text-brand-gold text-center">GA38 Agency</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-brand-ink/5">
                    <td className="p-6 font-medium">Bản sắc thương hiệu</td>
                    <td className="p-6 text-center text-brand-ink/40">Sáo rỗng, đại trà</td>
                    <td className="p-6 text-center font-bold text-brand-ink">Độc bản, sâu sắc</td>
                  </tr>
                  <tr className="border-b border-brand-ink/5">
                    <td className="p-6 font-medium">Không gian nội thất</td>
                    <td className="p-6 text-center text-brand-ink/40">Chỉ quan tâm thẩm mỹ</td>
                    <td className="p-6 text-center font-bold text-brand-ink">Đóng gói trải nghiệm</td>
                  </tr>
                  <tr className="border-b border-brand-ink/5">
                    <td className="p-6 font-medium">Đồng nhất hình ảnh</td>
                    <td className="p-6 text-center text-brand-ink/40">Rời rạc, thiếu kết nối</td>
                    <td className="p-6 text-center font-bold text-brand-ink">Đồng bộ tuyệt đối</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-brand-gold opacity-10 rounded-3xl transform rotate-3 -z-10 group-hover:rotate-0 transition-transform"></div>
            <div className="rounded-3xl overflow-hidden shadow-2xl relative">
              <img src={IMAGES.studio4} alt="GA38 Quality" className="w-full h-full object-cover" />
              <div className="absolute top-8 left-8 bg-brand-gold text-brand-ink px-4 py-2 font-bold uppercase tracking-widest text-xs rounded-full">
                Professional Grade
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { title: "Nghiên cứu & Thấu hiểu", desc: "Phân tích DNA thương hiệu và tệp khách hàng tiềm năng." },
    { title: "Sáng tạo & Chiến lược", desc: "Phát triển concepts độc bản kết hợp giữa hình ảnh và công năng." },
    { title: "Hiện thực hóa", desc: "Triển khai thi công nội thất và bộ nhận diện thương hiệu chuyên nghiệp." },
    { title: "Đồng hành & Tối ưu", desc: "Theo dõi phản hồi khách hàng để liên tục cải thiện tỷ lệ chuyển đổi." }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Hành trình 90 ngày</span>
          <h2 className="text-4xl md:text-6xl font-serif italic">Quy trình làm việc</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-[2.5rem] left-[60%] w-full h-[1px] bg-brand-ink/10"></div>
              )}
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full border border-brand-gold flex items-center justify-center text-2xl font-serif italic mb-8 bg-brand-paper hover:bg-brand-gold hover:text-white transition-all transform hover:scale-110 cursor-default">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-4 px-4">{step.title}</h3>
                <p className="text-brand-ink/50 text-sm leading-relaxed px-2">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-32 px-6 bg-brand-ink text-brand-paper overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="w-full md:w-1/2">
            <h2 className="text-5xl md:text-6xl font-serif italic mb-12 leading-tight">
              Khách hàng nói gì <br /> về <span className="text-brand-gold">đẳng cấp GA38?</span>
            </h2>
            <div className="relative h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={active}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <p className="text-2xl font-serif italic leading-relaxed text-white/80">
                    "{TESTIMONIALS[active].content}"
                  </p>
                  <div>
                    <h4 className="text-xl font-bold text-brand-gold">{TESTIMONIALS[active].name}</h4>
                    <p className="text-sm uppercase tracking-widest text-white/40">{TESTIMONIALS[active].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex gap-4 mt-8">
              {TESTIMONIALS.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActive(i)}
                  className={`w-12 h-1 bg-white transition-all ${active === i ? 'opacity-100 scale-x-110' : 'opacity-20 hover:opacity-50'}`}
                />
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 aspect-square relative">
            <div className="absolute inset-0 border-[20px] border-white/5 -m-10"></div>
            <img src={TESTIMONIALS[active].image} alt="Client Result" className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif italic mb-4">Câu hỏi thường gặp</h2>
          <p className="text-brand-ink/50 uppercase tracking-widest text-xs font-bold">Mọi thắc mắc của bạn đều có câu trả lời</p>
        </div>
        
        <div className="space-y-6">
          {FAQS.map((faq, i) => (
            <div key={i} className={`border-b border-brand-ink/10 pb-6 transition-all`}>
              <button 
                className="w-full flex justify-between items-center text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-lg md:text-xl font-bold hover:text-brand-gold transition-colors">{faq.question}</span>
                {open === i ? <X className="w-5 h-5 text-brand-gold" /> : <Plus className="w-5 h-5 text-brand-ink/30" />}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 text-brand-ink/50 leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ConsultationForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', need: 'Thiết kế thương hiệu (Branding)' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // URL Apps Script của bạn
    const SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbynCu6mQOuOIFRda9YrQiErLySjsK9E3iamRC4V98EMwGXveGExqmzx_W2ol5VKrJuu/exec';

    if (!SCRIPT_URL) {
      console.error('VITE_APPS_SCRIPT_URL is not defined');
      // Simulate success for demo purposes if URL is missing, or alert user
    }

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Apps Script requires no-cors for simple trigger
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      setSubmitStatus('success');
      setFormData({ name: '', phone: '', need: 'Thiết kế thương hiệu (Branding)' });
      
      // Sau 5 giây ẩn thông báo thành công
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-32 px-6 md:px-12 bg-brand-ink text-brand-paper relative overflow-hidden" id="contact">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/10 hidden md:block"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">Ready to start?</span>
            <h2 className="text-5xl md:text-7xl font-serif italic mb-8 leading-tight italic">Nâng tầm vị thế <br /> của bạn ngay hôm nay</h2>
            <div className="space-y-8 mt-12">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Hotline tư vấn</p>
                  <p className="text-xl font-bold">038 999 3838</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email liên hệ</p>
                  <p className="text-xl font-bold">hello@ga38.agency</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 md:p-14 rounded-[40px] text-brand-ink shadow-2xl">
            <h3 className="text-2xl font-serif italic mb-10 text-center">Đăng ký nhận <span className="text-brand-gold">Proposal MIỄN PHÍ</span></h3>
            
            {submitStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif mb-2">Gửi thành công!</h4>
                <p className="text-brand-ink/50">Chúng tôi sẽ liên hệ với bạn trong 24h tới.</p>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Họ và tên của bạn</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full border-b-2 border-brand-ink/10 py-4 focus:border-brand-gold outline-none transition-colors" 
                    placeholder="Ví dụ: Nguyễn Văn A" 
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Số điện thoại liên lạc</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full border-b-2 border-brand-ink/10 py-4 focus:border-brand-gold outline-none transition-colors" 
                    placeholder="090 000 0000" 
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Nhu cầu của bạn</label>
                  <select 
                    value={formData.need}
                    onChange={(e) => setFormData({...formData, need: e.target.value})}
                    className="w-full border-b-2 border-brand-ink/10 py-4 focus:border-brand-gold outline-none transition-colors bg-transparent"
                  >
                    <option>Thiết kế thương hiệu (Branding)</option>
                    <option>Thiết kế không gian (Interior)</option>
                    <option>Giải pháp trọn gói (All-in-one)</option>
                    <option>Khác...</option>
                  </select>
                </div>
                <div className="pt-6">
                  <button 
                    disabled={isSubmitting}
                    className={`w-full ${isSubmitting ? 'bg-gray-400' : 'bg-brand-ink'} text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-brand-gold transition-all flex items-center justify-center gap-3 group`}
                  >
                    {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu ngay'}
                    {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />}
                  </button>
                  {submitStatus === 'error' && (
                    <p className="text-red-500 text-[10px] text-center mt-4 font-bold uppercase">Có lỗi xảy ra, vui lòng thử lại!</p>
                  )}
                  <p className="text-center text-[10px] text-brand-ink/30 mt-6 uppercase tracking-widest font-bold">Cam kết bảo mật thông tin & Phản hồi trong 24h</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 md:px-12 bg-white border-t border-brand-ink/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 mb-20">
          <div className="col-span-2">
            <span className="text-3xl font-bold serif italic block mb-8">GA38.</span>
            <p className="text-brand-ink/50 text-sm max-w-sm leading-loose font-light">
              Boutique Creative Agency dẫn đầu xu hướng kết hợp Interior Design & Brand Identity. Chúng tôi mang đến sự tinh tế và hiệu quả chuyển đổi thực tế cho doanh nghiệp.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-8">Dịch vụ</h4>
            <ul className="space-y-4 text-xs font-medium text-brand-ink/40">
              <li className="hover:text-brand-gold cursor-pointer">Brand Identity</li>
              <li className="hover:text-brand-gold cursor-pointer">Interior Design</li>
              <li className="hover:text-brand-gold cursor-pointer">Retail Experience</li>
              <li className="hover:text-brand-gold cursor-pointer">Signature Concept</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-8">Theo dõi</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all cursor-pointer">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all cursor-pointer">
                <Globe className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-brand-ink/5 gap-8">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-ink/30">© 2026 GA38 CREATIVE AGENCY. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.2em] font-bold text-brand-ink/30">
            <span className="hover:text-brand-ink cursor-pointer">Privacy Policy</span>
            <span className="hover:text-brand-ink cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function LandingPage() {
  return (
    <div className="relative selection:bg-brand-gold selection:text-white">
      <Navbar />
      <Hero />
      <PainPoints />
      <StatsSection />
      <Solutions />
      <ComparisonSection />
      <ProcessSection />
      <Testimonials />
      <FAQSection />
      <ConsultationForm />
      <Footer />
      
      {/* Sticky CTA for Mobile */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden animate-fade-in-up">
        <a href="#contact" className="w-full glass-dark text-white p-4 rounded-2xl flex items-center justify-between font-bold text-sm uppercase tracking-widest shadow-2xl">
          <span>Nhận tư vấn ngay</span>
          <ArrowRight className="w-5 h-5 bg-brand-gold text-brand-ink rounded-full p-1" />
        </a>
      </div>
    </div>
  );
}
