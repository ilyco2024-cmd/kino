import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ChevronRight, 
  Smartphone, 
  Video, 
  Check, 
  Clock, 
  MessageCircle, 
  ArrowRight, 
  Play, 
  Star, 
  Minus,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  ChevronDown
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isVideoOpen]);

  // 初期状態で中央のRecommendedを見せるための処理
  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cardWidth = 280; // モバイルカードの概算幅
      container.scrollLeft = cardWidth / 2;
    }
  }, []);

  const points = [
    {
      id: "01",
      tag: "DIRECTING",
      title: "プロの「絵コンテ」をなぞるだけ",
      desc: "何を、どの角度から、何秒撮るか。プロの映像クリエイターが設計した「撮影指示書」をお渡しします。あなたはスマホを持って、その指示通りにシャッターを切るだけです。",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "02",
      tag: "GRADING",
      title: "映画の質感を作るカラー補正",
      desc: "スマホの映像が「映画」に変わる瞬間。熟練の編集者が1カットずつ色調補正（カラーグレーディング）を施し、iPhoneとは思えないドラマチックな質感に仕上げます。",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  const stories = [
    {
      name: "東京都 / 27歳",
      photo: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
      quote: "式場ムービーは20万円以上と言われて諦めかけていました。でもPRO.STUDIOのおかげで5万円で理想の映像が作れました。"
    },
    {
      name: "大阪府 / 30歳",
      photo: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
      quote: "スマホで撮ったとは思えない映画のような仕上がりでした。友だちからも『どこの業者？』と聞かれまくりです。"
    },
    {
      name: "福岡県 / 29歳",
      photo: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800",
      quote: "結婚式で上映したとき、会場が泣いていました。自分たちで撮ったからこそ、より想いが伝わった気がします。"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fdfcfb] text-[#1a1a1a] font-serif selection:bg-stone-200 overflow-x-hidden">
      
      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#1a1a1a]/95 backdrop-blur-md" onClick={() => setIsVideoOpen(false)}></div>
          <div className="relative w-full max-w-5xl aspect-video bg-stone-900 rounded-sm overflow-hidden shadow-2xl animate-fade-in">
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 z-10 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-8 h-8 stroke-1" />
            </button>
            <div className="w-full h-full flex items-center justify-center text-white/20 text-[10px] tracking-[0.5em]">
              <div className="text-center">
                <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Play className="w-4 h-4 fill-current ml-1" />
                </div>
                <p>PLAYING CONCEPT VIDEO</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white/80 backdrop-blur-lg py-4 border-b border-stone-100' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-end">
          <div className="flex flex-col leading-none">
            <span className="text-[9px] tracking-[0.6em] text-stone-400 mb-2 uppercase font-sans">Self Opening Movie</span>
            <span className="text-xl tracking-[0.15em] font-light">PRO.STUDIO</span>
          </div>
          <div className="hidden md:flex items-center space-x-12 text-[10px] tracking-[0.3em] font-sans uppercase text-stone-500">
            <a href="#" className="hover:text-black transition-colors">Concept</a>
            <a href="#" className="hover:text-black transition-colors">Service</a>
            <a href="#" className="hover:text-black transition-colors">Price</a>
            <button className="text-black border-b border-black pb-1 hover:opacity-50 transition-opacity uppercase font-bold">Contact</button>
          </div>
          <button className="md:hidden text-[10px] tracking-widest border-b border-black pb-1 uppercase font-bold">Menu</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover scale-100 animate-[subtle-zoom_30s_infinite_linear] will-change-transform brightness-[0.9]"
            alt="Wedding"
          />
          <div className="absolute inset-0 bg-stone-900/10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fdfcfb]"></div>
        </div>

        <div className="relative z-10 text-center px-6">
          <div className="overflow-hidden mb-8">
            <span className="inline-block text-white text-[10px] md:text-xs tracking-[0.6em] font-sans animate-slide-up uppercase opacity-80">
              New Standard for Wedding Movie
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-light text-white leading-[1.1] mb-12 tracking-tight">
            記憶を、<br />
            映画に昇華する。
          </h1>
          <div className="flex flex-col items-center">
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="group relative flex flex-col items-center text-white"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-all duration-500">
                <Play className="w-4 h-4 fill-current ml-1" />
              </div>
              <span className="text-[10px] tracking-[0.4em] font-sans uppercase">Play Concept</span>
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30">
          <div className="w-px h-16 bg-stone-900 animate-scroll-line"></div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 md:py-56 px-8 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-32 items-start text-center md:text-left">
          <div>
            <span className="text-stone-400 text-[10px] tracking-[0.5em] mb-6 block font-sans uppercase">Concept</span>
            <h2 className="text-3xl md:text-5xl font-light leading-tight tracking-tight mb-8 italic text-stone-800">
              Simple, <br />Minimal, <br />Authentic.
            </h2>
          </div>
          <div className="md:pt-16">
            <p className="text-[#4a4a4a] text-sm md:text-base leading-[2.4] tracking-widest font-light">
              式場指定のありふれたムービーではなく、<br />
              自分たちらしい、等身大の美しさを残したい。<br />
              <br />
              私たちは、プロが設計した「撮影のレシピ」を提供し、<br />
              おふたりが撮った何気ない日常の断片を、<br />
              一本の映画へと仕立て直します。
            </p>
          </div>
        </div>
      </section>

      {/* IMPROVED: Before & After Section */}
      <section className="py-24 md:py-40 bg-[#f7f3f0] px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-[#8c8279] text-[10px] tracking-[0.6em] mb-4 block font-sans uppercase">The Transformation</span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight italic text-stone-800">スマホ動画が、<br className="md:hidden" />映画に変わる瞬間。</h2>
          </div>

          <div className="relative flex flex-col md:grid md:grid-cols-2 gap-4 md:gap-px bg-stone-200 border border-stone-200 rounded-sm overflow-hidden shadow-xl">
            {/* Before */}
            <div className="bg-[#fdfcfb] p-6 md:p-16 relative">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <span className="text-[9px] tracking-[0.3em] py-1 px-3 bg-stone-100 text-stone-400 font-sans uppercase border border-stone-200/50">Before</span>
                <span className="text-xs tracking-widest text-stone-400">撮影したままの素材</span>
              </div>
              <div className="aspect-video bg-stone-100 mb-6 relative group overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60" alt="Before" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-[10px] tracking-[0.5em] text-stone-300 font-sans uppercase">Raw Footage</div>
                </div>
              </div>
              <ul className="space-y-3 text-[11px] md:text-sm text-stone-400 tracking-widest leading-relaxed font-light">
                <li className="flex items-center gap-2"><Minus className="w-3 h-3" />手ブレが目立つ一般的な映像</li>
                <li className="flex items-center gap-2"><Minus className="w-3 h-3" />日常感が強く、感動が薄い</li>
              </ul>
            </div>

            {/* Transition Icon (Mobile Only) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 md:hidden flex flex-col items-center">
               <div className="bg-[#1a1a1a] text-white p-3 rounded-full shadow-2xl border-4 border-[#f7f3f0]">
                  <Sparkles className="w-5 h-5 animate-pulse" />
               </div>
            </div>

            {/* After */}
            <div className="bg-white p-6 md:p-16 relative">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <span className="text-[9px] tracking-[0.3em] py-1 px-3 bg-[#1a1a1a] text-white font-sans uppercase">After</span>
                <span className="text-xs tracking-widest text-stone-800 font-bold">PRO.STUDIO Grading</span>
              </div>
              <div className="aspect-video mb-6 relative group overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="After" />
                <button 
                  onClick={() => setIsVideoOpen(true)}
                  className="absolute inset-0 bg-black/20 hover:bg-black/40 transition-colors flex items-center justify-center group"
                >
                   <div className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                     <Play className="w-4 h-4 fill-current ml-1" />
                   </div>
                </button>
              </div>
              <ul className="space-y-3 text-[11px] md:text-sm text-stone-700 tracking-widest leading-relaxed font-medium">
                <li className="flex items-center gap-2 text-rose-800"><Check className="w-3 h-3" />映画の質感を再現するカラー補正</li>
                <li className="flex items-center gap-2 text-rose-800"><Check className="w-3 h-3" />感動を最大化するシネマティック編集</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* IMPROVED: Comparison Section (Mobile Horizontal Scroll) */}
      <section className="py-32 md:py-40 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16 md:mb-24">
            <span className="text-stone-400 text-[10px] tracking-[0.6em] mb-6 block font-sans uppercase">Compare</span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4 text-stone-800">賢い、美学。</h2>
            <p className="text-stone-400 text-[10px] md:text-xs tracking-[0.3em] font-sans uppercase">The smartest way to your wedding movie</p>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="flex items-center justify-center gap-2 mb-6 md:hidden text-stone-400 animate-pulse">
             <ChevronRight className="w-4 h-4 rotate-180" />
             <span className="text-[10px] tracking-widest font-sans uppercase">Swipe to compare</span>
             <ChevronRight className="w-4 h-4" />
          </div>

          <div 
            ref={scrollRef}
            className="flex md:grid md:grid-cols-3 gap-6 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-10 px-4 -mx-4 md:px-0 md:mx-0 items-center"
          >
            {/* Left Card: Self Made */}
            <div className="min-w-[280px] md:min-w-0 snap-center p-8 md:p-10 rounded-sm border border-stone-100 bg-[#fdfcfb] flex flex-col h-[420px] md:h-[450px] justify-between opacity-70">
              <div>
                <h4 className="text-stone-400 font-sans uppercase text-[10px] tracking-[0.3em] mb-8">Case 01. 自作する</h4>
                <div className="space-y-6">
                  <div className="border-b border-stone-100 pb-4">
                    <span className="text-[9px] text-stone-300 block mb-1 uppercase font-sans tracking-widest">Cost</span>
                    <span className="text-lg font-light tracking-widest text-stone-400">0 JPY 〜</span>
                  </div>
                  <div className="text-[11px] md:text-sm text-stone-400 font-light leading-relaxed">膨大な時間と編集スキルの壁、<br />そしてクオリティの妥協。</div>
                </div>
              </div>
              <p className="text-[9px] tracking-[0.2em] text-stone-300 italic text-center uppercase font-sans">High Risk Choice</p>
            </div>

            {/* Center Card: Our Service (Recommended) */}
            <div className="min-w-[300px] md:min-w-0 snap-center p-10 md:p-12 rounded-sm bg-[#f7f3f0] text-[#1a1a1a] flex flex-col h-[480px] md:h-[520px] justify-between shadow-2xl border border-stone-200/50 relative z-10 md:scale-110">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1a1a1a] text-white text-[9px] tracking-[0.5em] font-bold px-8 py-3 rounded-full uppercase font-sans shadow-xl whitespace-nowrap">
                Recommended
              </div>
              <div>
                <h4 className="text-[#8c8279] font-sans uppercase text-[10px] tracking-[0.4em] mb-10">Case 02. 当サービス</h4>
                <div className="space-y-8">
                  <div className="border-b border-stone-200 pb-5">
                    <span className="text-[9px] text-stone-400 block mb-2 uppercase font-sans tracking-widest">Cost</span>
                    <span className="text-3xl md:text-4xl font-light tracking-tighter">50,000<span className="text-xs ml-2 tracking-widest">JPY</span></span>
                  </div>
                  <div className="border-b border-stone-200 pb-5">
                    <span className="text-[9px] text-stone-400 block mb-2 uppercase font-sans tracking-widest">Efficiency</span>
                    <span className="text-sm md:text-base font-light tracking-widest flex items-center gap-2">
                       <Smartphone className="w-4 h-4" /> スマホ撮影のみ
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] tracking-[0.5em] text-[#8c8279] font-bold uppercase font-sans border border-[#8c8279]/20 py-2 inline-block px-4">The Best Performance</p>
              </div>
            </div>

            {/* Right Card: Studio */}
            <div className="min-w-[280px] md:min-w-0 snap-center p-8 md:p-10 rounded-sm border border-stone-100 bg-[#fdfcfb] flex flex-col h-[420px] md:h-[450px] justify-between opacity-70">
              <div>
                <h4 className="text-stone-400 font-sans uppercase text-[10px] tracking-[0.3em] mb-8">Case 03. 式場外注</h4>
                <div className="space-y-6">
                  <div className="border-b border-stone-100 pb-4">
                    <span className="text-[9px] text-stone-300 block mb-1 uppercase font-sans tracking-widest">Cost</span>
                    <span className="text-lg font-light tracking-widest text-stone-400">150,000 JPY 〜</span>
                  </div>
                  <div className="text-[11px] md:text-sm text-stone-400 font-light leading-relaxed">式場の中間マージンによる、<br />不透明で高額な費用。</div>
                </div>
              </div>
              <p className="text-[9px] tracking-[0.2em] text-stone-300 italic text-center uppercase font-sans">High Cost Choice</p>
            </div>
          </div>
        </div>
      </section>

      {/* Couple's Stories Section */}
      <section className="py-24 md:py-56 px-6 md:px-8 bg-[#fdfcfb]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8 text-center md:text-left">
            <div className="max-w-xl">
              <span className="text-stone-400 text-[10px] tracking-[0.5em] mb-6 block font-sans uppercase">Real Stories</span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight italic text-stone-800 leading-tight">
                「選んでよかった」の声。
              </h2>
            </div>
            <div className="hidden md:block">
               <button className="text-[10px] tracking-[0.4em] font-sans uppercase border-b border-stone-200 pb-2 hover:border-black transition-colors">View all stories</button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {stories.map((story, i) => (
              <div key={i} className="flex flex-col group">
                <div className="aspect-[3/4] overflow-hidden grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 mb-8 rounded-sm shadow-sm">
                  <img src={story.photo} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={story.name} />
                </div>
                <div className="px-2">
                  <p className="text-stone-800 text-sm md:text-base leading-[2] tracking-widest font-light mb-6 italic">
                    「{story.quote}」
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[0.2em] text-stone-400 font-sans uppercase">{story.name}</span>
                    <button 
                      onClick={() => setIsVideoOpen(true)}
                      className="text-[10px] tracking-[0.4em] text-stone-800 font-bold border-b border-stone-800 pb-1 flex items-center gap-2 group"
                    >
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>Watch Sample</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Points - Editorial Style */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto space-y-32 md:space-y-64">
          {points.map((point, i) => (
            <div key={point.id} className={`flex flex-col md:flex-row gap-12 md:gap-24 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 w-full overflow-hidden">
                <div className="aspect-[3/4] md:aspect-[4/5] overflow-hidden grayscale-[0.3] hover:grayscale-0 transition-all duration-1000">
                  <img src={point.image} alt={point.title} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex-1 max-w-md text-center md:text-left">
                <span className="text-stone-200 text-4xl md:text-6xl font-light font-sans mb-6 md:mb-8 block leading-none">{point.id}</span>
                <span className="text-[10px] tracking-[0.4em] text-stone-400 font-sans mb-4 block uppercase">{point.tag}</span>
                <h3 className="text-2xl md:text-3xl font-light tracking-widest mb-6 md:mb-8">{point.title}</h3>
                <p className="text-stone-500 text-sm md:text-base leading-relaxed tracking-[0.1em] font-light">
                  {point.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Guarantees Section */}
      <section className="py-24 md:py-48 bg-[#1a1a1a] text-[#fdfcfb]">
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-16 md:mb-24">
            <span className="text-stone-500 text-[10px] tracking-[0.6em] mb-4 block font-sans uppercase">Our Promises</span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight italic">安心の、3つの保証。</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            <div className="text-center group">
              <div className="w-14 h-14 md:w-16 md:h-16 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 group-hover:bg-white/5 transition-colors">
                <RefreshCw className="w-5 h-5 md:w-6 md:h-6 stroke-[1] text-stone-400" />
              </div>
              <h4 className="text-base md:text-lg font-light tracking-widest mb-4">① 修正保証</h4>
              <p className="text-[11px] md:text-xs text-stone-500 leading-loose tracking-widest font-light px-4">
                完成後、1回まで無料で修正を承ります。おふたりの納得いくまで丁寧に仕上げます。
              </p>
            </div>
            <div className="text-center group">
              <div className="w-14 h-14 md:w-16 md:h-16 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 group-hover:bg-white/5 transition-colors">
                <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 stroke-[1] text-stone-400" />
              </div>
              <h4 className="text-base md:text-lg font-light tracking-widest mb-4">② 全額返金保証</h4>
              <p className="text-[11px] md:text-xs text-stone-500 leading-loose tracking-widest font-light px-4">
                万が一仕上がりにご満足いただけない場合、全額返金を保証。クオリティへの自信の証です。
              </p>
            </div>
            <div className="text-center group">
              <div className="w-14 h-14 md:w-16 md:h-16 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 group-hover:bg-white/5 transition-colors">
                <MessageCircle className="w-5 h-5 md:w-6 md:h-6 stroke-[1] text-stone-400" />
              </div>
              <h4 className="text-base md:text-lg font-light tracking-widest mb-4">③ 無料相談</h4>
              <p className="text-[11px] md:text-xs text-stone-500 leading-loose tracking-widest font-light px-4">
                公式LINEで24時間いつでも相談可能。撮影前の不安を、専任スタッフが解消します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-32 md:py-64 px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="mb-24 md:mb-32 text-center md:text-left">
            <span className="text-stone-400 text-[10px] tracking-[0.5em] mb-4 block font-sans uppercase">Process</span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight italic text-stone-800">完成までの歩み</h2>
          </div>

          <div className="space-y-20 md:space-y-24">
            {[
              { num: "01", title: "Reservation", desc: "公式LINEより、お好みの世界観を選択。専任のコンシェルジュがヒアリングを行います。" },
              { num: "02", title: "Manual", desc: "撮影のレシピを記した「シネマレシピ」をお届け。おふたりのペースで撮影を開始。" },
              { num: "03", title: "Creation", desc: "撮り終えた映像をクラウドへ。プロのカラーリストが、光と色を丁寧に整えます。" },
              { num: "04", title: "Delivery", desc: "約1週間後、あなただけの映画が完成。最高画質のデータをお届けします。" }
            ].map((step, i) => (
              <div key={i} className="flex gap-8 md:gap-20 group">
                <div className="text-stone-200 text-3xl md:text-5xl font-sans font-light tracking-tighter group-hover:text-stone-800 transition-colors duration-700">{step.num}</div>
                <div className="pt-1 md:pt-2">
                  <h4 className="text-[11px] md:text-xs tracking-[0.4em] font-sans uppercase text-stone-400 mb-3 md:mb-4">{step.title}</h4>
                  <p className="text-stone-600 text-xs md:text-base leading-[2] tracking-widest font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#fdfcfb] px-6 md:px-8 border-t border-stone-100">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-stone-400 text-[10px] tracking-[0.6em] mb-4 block font-sans uppercase">Q&A</span>
            <h2 className="text-2xl md:text-4xl font-light tracking-tight italic text-stone-800">よくあるご質問</h2>
          </div>
          <div className="space-y-6 md:space-y-8">
            {[
              { q: "iPhone以外でも制作可能ですか？", a: "はい、Androidの最新機種であれば問題なく制作可能です。4K撮影設定などのアドバイスも個別に行っております。" },
              { q: "三脚は必要ですか？", a: "三脚があるとより安定した映画らしい映像になりますが、あえて手持ちで自然な質感にするレシピもご用意しています。" }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100">
                <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                  <span className="text-stone-300 font-serif italic text-xl md:text-2xl leading-none">Q.</span>
                  <h4 className="text-xs md:text-base font-medium tracking-[0.05em] leading-relaxed">{faq.q}</h4>
                </div>
                <div className="flex items-start gap-3 md:gap-4 pl-6 md:pl-8 border-l border-stone-50">
                  <p className="text-stone-500 text-[11px] md:text-sm leading-[2] font-light tracking-widest">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <footer className="pt-32 pb-32 md:pt-48 md:pb-32 px-8 text-center bg-white relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-6xl font-light mb-12 md:mb-16 leading-tight tracking-tight italic text-stone-800">
            Forever, <br />In your cinematic.
          </h2>
          
          <div className="inline-block w-full md:w-auto">
            <a href="#" className="group relative block bg-[#1a1a1a] text-[#fdfcfb] px-8 py-6 md:px-24 md:py-10 rounded-full overflow-hidden transition-all duration-700 hover:shadow-2xl">
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-[8px] md:text-[9px] tracking-[0.4em] mb-2 font-sans opacity-60 uppercase">Contact via LINE</span>
                <span className="text-sm md:text-xl tracking-[0.2em] font-light">公式LINEで無料相談</span>
              </div>
              <div className="absolute inset-0 bg-stone-800 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
            </a>
          </div>
          
          <div className="mt-24 md:mt-32 pt-16 md:pt-20 border-t border-stone-50 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 opacity-30 text-[8px] md:text-[9px] tracking-[0.3em] font-sans uppercase">
            <div className="text-xs md:text-sm tracking-[0.2em] font-serif normal-case opacity-100">PRO.STUDIO</div>
            <div className="flex gap-6 md:gap-8">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Instagram</a>
            </div>
            <div>&copy; 2024 PRO.STUDIO ALL RIGHTS RESERVED.</div>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-xs z-[60] transition-all duration-1000 ease-in-out ${scrolled && !isVideoOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
        <a href="#" className="bg-[#1a1a1a] text-white py-5 px-8 rounded-full shadow-2xl flex items-center justify-between group active:scale-95 transition-all">
          <span className="text-[9px] tracking-[0.3em] font-sans uppercase font-bold pl-2">Get Sample</span>
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors">
            <ArrowRight className="w-3 h-3" />
          </div>
        </a>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600&display=swap');
        
        body {
          font-family: 'Shippori+Mincho', serif;
          -webkit-font-smoothing: antialiased;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes subtle-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
        
        @keyframes scroll-line {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }

        .animate-scroll-line {
          animation: scroll-line 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default App;
