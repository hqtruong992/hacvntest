/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  FlaskConical, 
  Microscope, 
  Menu, 
  X,
  Send,
  MessageCircle
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-blue flex items-center justify-center rounded-sm">
            <span className="text-white font-serif font-bold text-xl tracking-tighter">H</span>
          </div>
          <span className="text-2xl font-serif font-bold tracking-widest text-brand-blue">HACVN</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {['Trang Chủ', 'Giới Thiệu', 'Chuyên Môn', 'Dịch Vụ', 'Liên hệ'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-semibold hover:text-brand-green transition-colors tracking-widest uppercase"
            >
              {item}
            </a>
          ))}
          <a 
            href="https://zalo.me" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative px-8 py-3 bg-white text-brand-blue text-[10px] font-extrabold uppercase tracking-widest rounded-full gold-glow group transition-all hover:bg-brand-gold hover:text-white"
          >
            <span className="relative z-10 flex items-center gap-2">
              Tư vấn Zalo
              <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse"></div>
            </span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-brand-blue" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {['Trang Chủ', 'Giới Thiệu', 'Chuyên Môn', 'Dịch Vụ', 'Liên hệ'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-lg font-serif font-medium border-b border-gray-50 pb-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="https://zalo.me" 
                className="mt-4 bg-brand-blue text-white py-4 text-center rounded-sm font-bold uppercase tracking-widest"
              >
                Tư vấn Zalo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`mb-16 ${centered ? 'text-center' : ''}`}
  >
    <div className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
      <div className="w-12 h-[1px] bg-brand-green" />
      <span className="text-brand-green text-xs font-semibold tracking-[0.3em] uppercase">{subtitle}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue">{title}</h2>
  </motion.div>
);

const Hero = () => (
  <section id="trang-chủ" className="relative h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1579154273821-df13b27b5879?auto=format&fit=crop&q=80&w=2000" 
        alt="Laboratory background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-blue/70 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-brand-blue/20" />
    </div>

    <div className="container mx-auto px-6 relative z-10 pt-20">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <span className="inline-block text-brand-green font-semibold tracking-[0.4em] uppercase mb-6 text-sm">
          Measure Risk - Create Safety
        </span>
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white leading-tight mb-8">
          HACVN – <br />
          <span className="text-brand-green italic font-normal">Uy tín</span> và Tin cậy
        </h1>
        <p className="text-white/80 text-xl md:text-2xl font-light tracking-wide max-w-2xl mb-12 border-l-2 border-brand-gold pl-6 leading-relaxed">
          KHOA HỌC CHO MAI SAU. Dẫn đầu trong lĩnh vực thử nghiệm và phân tích công nghệ cao tại Việt Nam.
        </p>
        
        <div className="flex flex-wrap gap-6">
          <motion.a 
            href="#liên-hệ"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-brand-blue text-white font-bold tracking-widest uppercase text-xs hover:translate-y-[-2px] transition-all duration-300 rounded-sm cursor-pointer"
          >
            Bắt đầu thử nghiệm
          </motion.a>
          <motion.a 
            href="#chuyên-môn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 border border-brand-blue text-white font-bold tracking-widest uppercase text-xs hover:bg-white hover:text-brand-blue transition-all duration-300 backdrop-blur-sm rounded-sm cursor-pointer"
          >
            Tài liệu chuyên môn
          </motion.a>
        </div>
      </motion.div>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/50"
    >
      <span className="text-[10px] tracking-[0.5em] uppercase">Cuộn để xem tiếp</span>
      <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent" />
    </motion.div>
  </section>
);

const Expertise = () => {
  const oecdTests = [
    {
      code: "OECD 423",
      title: "Độc Tính Đường Miệng Cấp Tính",
      desc: "Thử nghiệm phân nhóm liều cố định nhằm xác định mức độ độc hại của hóa chất khi tiếp nhận qua đường tiêu hóa.",
      standard: "Acute Oral Toxicity - Acute Toxic Class Method"
    },
    {
      code: "OECD 402",
      title: "Độc Tính Đường Da Cấp Tính",
      desc: "Xác định các tác dụng độc hại sau khi áp dụng hóa chất lên da trong một khoảng thời gian ngắn.",
      standard: "Acute Dermal Toxicity"
    },
    {
      code: "OECD 403",
      title: "Độc Tính Đường Hô Hấp Cấp Tính",
      desc: "Đánh giá mức độ rủi ro khi hít phải các loại bụi, sương hoặc khí của hoạt chất thuốc bảo vệ thực vật.",
      standard: "Acute Inhalation Toxicity"
    },
    {
      code: "OECD 404",
      title: "Kích Ứng/Ăn Mòn Da Cấp Tính",
      desc: "Thử nghiệm trên Thỏ trắng để xác định khả năng gây kích ứng hoặc ăn mòn mô da của hóa chất.",
      standard: "Acute Dermal Irritation/Corrosion"
    },
    {
      code: "OECD 405",
      title: "Kích Ứng/Ăn Mòn Mắt Cấp Tính",
      desc: "Đánh giá mức độ tổn thương mắt khi tiếp xúc trực tiếp với hóa chất thử nghiệm.",
      standard: "Acute Eye Irritation/Corrosion"
    },
    {
      code: "OECD 406",
      title: "Nhạy Cảm Da",
      desc: "Thử nghiệm trên Chuột lang (Guinea Pig) để xác định khả năng gây dị ứng hoặc nhạy cảm của da.",
      standard: "Skin Sensitisation"
    }
  ];

  return (
    <section id="chuyên-môn" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading title="Tiêu Chuẩn Chuyên Môn OECD" subtitle="Our Expertise" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {oecdTests.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-gray-100 hover:border-brand-gold bg-brand-cream/10 transition-all group"
            >
              <div className="text-brand-green font-bold text-sm tracking-widest mb-2">{test.code}</div>
              <h3 className="text-xl font-serif font-bold text-brand-blue mb-3">{test.title}</h3>
              <p className="text-xs text-brand-blue/40 italic mb-4 uppercase tracking-tighter">{test.standard}</p>
              <p className="text-brand-blue/70 text-sm leading-relaxed">
                {test.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  return (
    <section id="giới-thiệu" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-12">
            <SectionHeading title="Quá Trình Hình Thành & Phát Triển" subtitle="History & Heritage" centered={false} />
          </div>
          
          <div className="lg:col-span-7 space-y-6">
            <div className="prose prose-lg text-brand-blue/80 font-light leading-relaxed">
              <p>
                Được thành lập với tầm nhìn trở thành trung tâm thử nghiệm hàng đầu tại khu vực phía Nam, 
                <span className="font-bold text-brand-blue"> HACVN</span> bắt đầu hành trình của mình từ những khát vọng kiến tạo một nền nông nghiệp an toàn và bền vững.
              </p>
              <h4 className="text-xl font-serif font-bold text-brand-blue mt-8 mb-4">Giai đoạn Khởi đầu (2015 - 2017)</h4>
              <p>
                Những ngày đầu, chúng tôi tập trung vào việc kiện toàn bộ máy nhân sự là các chuyên viên kỹ thuật giàu kinh nghiệm trong ngành sinh học tốt nghiệp từ các trường nổi tiếng về chuyên ngành sinh như ĐH Khoa học Tự nhiên (ĐHQG Hà Nội & TP.HCM), ĐH Bách khoa (Hà Nội & TP.HCM), ĐH Nông Lâm TP.HCM. Hệ thống phòng thí nghiệm được đầu tư bài bản với tổng diện tích hơn 500m2, đặt tại Quận 12, Tp. HCM, chuyên tâm vào nghiên cứu độc tính cơ bản.
              </p>
              <h4 className="text-xl font-serif font-bold text-brand-blue mt-8 mb-4">Giai đoạn Bứt phá (2017 - Hiện nay)</h4>
              <p>
                HACVN đã hoàn thiện quy trình thử nghiệm theo các tiêu chuẩn quốc tế OECD 423, 402, 403, 404, 405 và 406. Chúng tôi đã hỗ trợ hàng trăm doanh nghiệp trong và ngoài nước hoàn thiện hồ sơ độc tính cho các loại thuốc bảo vệ thực vật, hóa chất gia dụng, khẳng định vị thế "Đo lường rủi ro - Kiến tạo an toàn".
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
             <div className="space-y-4 pt-12">
                <img src="https://images.unsplash.com/photo-1532187875605-2fe35932d761?auto=format&fit=crop&q=80&w=400" className="w-full h-64 object-cover rounded-sm gold-glow" referrerPolicy="no-referrer" />
                <div className="p-6 bg-brand-blue text-white text-center">
                  <div className="text-3xl font-bold font-serif">100+</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Dự án/Năm</div>
                </div>
             </div>
             <div className="space-y-4">
                <div className="p-6 bg-brand-green text-brand-blue text-center">
                  <div className="text-3xl font-bold font-serif">ISO</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-blue/50">Chứng nhận chuẩn</div>
                </div>
                <img src="https://images.unsplash.com/photo-1624398332421-456f3f3816fc?auto=format&fit=crop&q=80&w=400" className="w-full h-80 object-cover rounded-sm border border-brand-gold" referrerPolicy="no-referrer" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="dịch-vụ" className="py-24 bg-brand-blue text-white">
      <div className="container mx-auto px-6">
        <SectionHeading title="Dịch Vụ Thử Nghiệm" subtitle="Global Services" centered={false} />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              HACVN cung cấp gói dịch vụ toàn diện về thử nghiệm độc tính sinh học theo đúng tiến trình của 
              <span className="text-brand-green font-bold"> OECD Guidelines for the Testing of Chemicals</span>. 
              Chúng tôi cam kết kết quả chính xác, khách quan, đáp ứng các yêu cầu khắt khe nhất để hoàn thiện hồ sơ đăng ký hoạt chất.
            </p>
            <div className="space-y-4">
              {[
                "Thử nghiệm độc tính cấp tính theo đường miệng (OECD423)",
                "Thử nghiệm độc tính cấp tính theo đường da (OECD402)",
                "Thử nghiệm độc tính cấp tính đường hô hấp (OECD403)",
                "Kích ứng/Ăn mòn da & mắt (OECD404, OECD405)",
                "Thử nghiệm nhạy cảm da (OECD406)"
              ].map((service, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-brand-green/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-brand-green rounded-full shadow-[0_0_10px_#2ecc71]" />
                  </div>
                  <span className="text-sm font-medium tracking-wide">{service}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video gold-glow overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200" 
                alt="Laboratory testing" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-brand-green p-6 shadow-xl hidden md:block">
              <span className="text-2xl font-serif font-bold text-brand-blue">Chuẩn OECD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Partners = () => {
  const logos = [
    { 
      name: "Cổ phần Lộc Trời", 
      url: "https://loctroi.vn/", 
      img: "https://loctroi.vn/wp-content/uploads/2021/04/Logo-Loc-Troi-Group-1.png" 
    },
    { 
      name: "Cổ phần Đồng Xanh", 
      url: "https://www.dongxanhvn.com/", 
      img: "https://www.dongxanhvn.com/images/logo.png" 
    },
    { 
      name: "Saturn Chemical", 
      url: "https://saturnchem.com/", 
      img: "https://saturnchem.com/wp-content/uploads/2019/04/logo.png" 
    },
    { 
      name: "Việt Thắng Group", 
      url: "https://vietthanggroup.com.vn/", 
      img: "https://vietthanggroup.com.vn/wp-content/uploads/2019/04/logo-viet-thang.png" 
    },
    { 
      name: "Liên Nông Việt Nam", 
      url: "https://liennongvn.com/", 
      img: "https://liennongvn.com/images/logo.png" 
    },
  ];

  return (
    <section className="py-24 bg-brand-cream/50 relative">
      <div className="container mx-auto px-6">
        <SectionHeading title="Đối Tác Chiến Lược" subtitle="Partners" />
        
        <div className="flex flex-wrap justify-center gap-12 lg:gap-16 items-center">
          {logos.map((logo, idx) => (
            <motion.a 
              key={idx}
              href={logo.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex justify-center transition-all"
            >
              <div className="text-center group max-w-[150px]">
                <div className="h-20 flex items-center justify-center mb-4 bg-white/40 p-4 rounded-sm border border-transparent group-hover:border-brand-gold/30 group-hover:bg-white transition-all shadow-sm">
                  <img 
                    src={logo.img} 
                    alt={logo.name} 
                    className="max-h-full max-w-full object-contain partner-logo"
                    onError={(e) => {
                      // Fallback to text if image fails to load
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-blue/40 group-hover:text-brand-blue transition-colors">
                  {logo.name}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="liên-hệ" className="py-24 bg-brand-blue text-white overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/[0.02] -skew-x-12 translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-brand-green" />
              <span className="text-brand-green text-xs font-semibold tracking-[0.3em] uppercase">Get In Touch</span>
            </div>
            <h2 className="text-5xl font-serif font-bold mb-8 italic">Liên hệ tư vấn ngay</h2>
            <p className="text-white/60 mb-12 text-lg leading-relaxed max-w-lg">
              Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng hỗ trợ bạn về các giải pháp thử nghiệm và phân tích kỹ thuật cao.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-sm">
                  <MapPin className="text-brand-green" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Địa chỉ</h4>
                  <p className="text-white/60">114 TX52 Phường Thới An, Tp. Hồ Chí Minh</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-sm">
                  <Phone className="text-brand-green" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Điện thoại</h4>
                  <p className="text-white/60">+84 28 1234 5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-sm">
                  <Mail className="text-brand-green" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Email</h4>
                  <p className="text-white/60">info@hacvn-tech.vn</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-sm shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 p-4">
              <Send className="text-brand-blue/10" size={64} />
            </div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-blue/40">Họ và Tên</label>
                  <input type="text" className="w-full bg-gray-50 border-gray-100 p-4 text-brand-blue outline-none focus:border-brand-green border transition-all" placeholder="Nguyễn Văn A" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-blue/40">Email</label>
                  <input type="email" className="w-full bg-gray-50 border-gray-100 p-4 text-brand-blue outline-none focus:border-brand-green border transition-all" placeholder="email@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-blue/40">Số Điện Thoại</label>
                <input type="text" className="w-full bg-gray-50 border-gray-100 p-4 text-brand-blue outline-none focus:border-brand-green border transition-all" placeholder="090 123 4567" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-blue/40">Nội dung yêu cầu</label>
                <textarea rows={4} className="w-full bg-gray-50 border-gray-100 p-4 text-brand-blue outline-none focus:border-brand-green border transition-all resize-none" placeholder="Mô tả nhu cầu thử nghiệm của bạn..."></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-blue text-white py-5 font-bold uppercase tracking-[0.2em] text-xs shadow-lg shadow-brand-blue/20"
              >
                Gửi yêu cầu ngay
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-brand-blue py-16 text-white/80">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-brand-green flex items-center justify-center rounded-sm">
              <span className="text-brand-blue font-serif font-bold text-lg tracking-tighter">H</span>
            </div>
            <span className="text-xl font-serif font-bold tracking-widest text-white uppercase">HACVN</span>
          </div>
          <p className="text-white/60 max-w-sm leading-relaxed mb-8 italic">
            CÔNG TY TNHH Thử Nghiệm Và Phân Tích Công Nghệ Cao Việt Nam. Sứ mệnh của chúng tôi là kiến tạo sự an toàn thông qua các giải pháp khoa học đo lường rủi ro chuẩn xác nhất.
          </p>
          <div className="flex gap-4">
            {[1, 2, 3, 4].map(i => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-brand-green hover:border-brand-green transition-all">
                <div className="w-4 h-4 bg-current rounded-full" />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-8 text-white/40">Dịch Vụ</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#dịch-vụ" className="hover:text-brand-green transition-colors">Thử nghiệm độc tính</a></li>
            <li><a href="#" className="hover:text-brand-green transition-colors">Tư vấn hồ sơ độc tính</a></li>
            <li><a href="#" className="hover:text-brand-green transition-colors">Tư vấn đăng ký thuốc</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-8 text-white/40">Công Ty</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#giới-thiệu" className="hover:text-brand-green transition-colors">Về chúng tôi</a></li>
            <li><a href="#" className="hover:text-brand-green transition-colors">Tuyển dụng</a></li>
            <li><a href="#" className="hover:text-brand-green transition-colors">Tin tức khoa học</a></li>
            <li><a href="#" className="hover:text-brand-green transition-colors">Chính sách bảo mật</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-white/20">
        <p>&copy; 2024 HACVN Co., Ltd. All rights reserved.</p>
        <p>114 TX52 Phường Thới An, Tp. Hồ Chí Minh</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutUs />
      <Expertise />
      <Services />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
}
