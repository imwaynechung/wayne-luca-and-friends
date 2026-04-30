'use client';

const FRIENDS = [
  { name: 'Luca',   emoji: '🦊', color: '#fb923c', tag: 'The curious one'    },
  { name: 'Mochi',  emoji: '🐼', color: '#94a3b8', tag: 'The cuddly one'     },
  { name: 'Pip',    emoji: '🐰', color: '#f9a8d4', tag: 'The bouncy one'     },
  { name: 'Otto',   emoji: '🦉', color: '#a78bfa', tag: 'The wise one'       },
  { name: 'Bramble',emoji: '🦔', color: '#86efac', tag: 'The shy one'        },
  { name: 'Marlow', emoji: '🐢', color: '#5eead4', tag: 'The thoughtful one' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #fff7ed 0%, #ffe4d3 100%)' }}>
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 opacity-40 animate-blob"
           style={{ background: 'radial-gradient(circle at 30% 30%, #fdba74, transparent 70%)' }} />
      <div className="pointer-events-none absolute top-1/3 -right-40 w-[28rem] h-[28rem] opacity-30 animate-blob"
           style={{ background: 'radial-gradient(circle at 60% 40%, #fbcfe8, transparent 70%)', animationDelay: '-4s' }} />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 w-[26rem] h-[26rem] opacity-30 animate-blob"
           style={{ background: 'radial-gradient(circle at 50% 50%, #bae6fd, transparent 70%)', animationDelay: '-8s' }} />

      <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 sm:pt-28">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur rounded-full px-4 py-1.5 mb-6 border border-orange-200 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-orange-900">Now with extra hugs</span>
          </div>
          <h1
            className="text-5xl sm:text-7xl font-bold text-stone-900 leading-[1.05] mb-5 animate-fade-up delay-100"
            style={{ fontFamily: 'var(--font-fraunces)' }}
          >
            Luca <span className="inline-block animate-wiggle origin-bottom">🦊</span> <br className="sm:hidden" />
            <span className="text-orange-500">&amp; Friends</span>
          </h1>
          <p className="text-lg sm:text-xl text-stone-600 leading-relaxed mb-9 animate-fade-up delay-200">
            A tiny universe of stories, doodles, and friendships — where every small creature gets a big adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-up delay-300">
            <button
              onClick={() => document.getElementById('friends')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-4 rounded-full text-white font-bold text-base tap-press cta-shimmer shadow-lg"
              style={{ background: 'linear-gradient(135deg, #fb923c, #ea580c)', boxShadow: '0 10px 28px rgba(234,88,12,0.35)' }}
            >
              Meet the friends →
            </button>
            <button
              onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-4 rounded-full font-bold text-base tap-press border-2 border-stone-300 text-stone-700 bg-white/70 backdrop-blur"
            >
              Read the story
            </button>
          </div>
        </div>

        {/* Floating mascot */}
        <div className="flex justify-center mt-16 animate-fade-up delay-400">
          <div className="relative">
            <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full flex items-center justify-center text-8xl sm:text-9xl animate-float shadow-2xl"
                 style={{ background: 'linear-gradient(135deg, #fed7aa, #fdba74)' }}>
              🦊
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-yellow-200 flex items-center justify-center text-2xl shadow-lg animate-wiggle">
              ✨
            </div>
          </div>
        </div>

        {/* Friends grid */}
        <section id="friends" className="mt-24 sm:mt-32">
          <div className="text-center mb-10 animate-fade-up">
            <p className="text-orange-600 font-bold uppercase text-xs tracking-widest mb-2">The Crew</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900" style={{ fontFamily: 'var(--font-fraunces)' }}>
              Meet the gang
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
            {FRIENDS.map((f, i) => (
              <div
                key={f.name}
                className="bg-white/80 backdrop-blur rounded-3xl p-5 border border-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all animate-fade-up tap-press cursor-pointer"
                style={{ animationDelay: `${0.1 + i * 0.05}s` }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-3"
                  style={{ background: f.color + '33' }}
                >
                  {f.emoji}
                </div>
                <div className="text-lg font-bold text-stone-900" style={{ fontFamily: 'var(--font-fraunces)' }}>
                  {f.name}
                </div>
                <div className="text-xs font-medium" style={{ color: f.color }}>
                  {f.tag}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Story section */}
        <section id="story" className="mt-24 sm:mt-32">
          <div className="bg-white/80 backdrop-blur rounded-[2.5rem] p-8 sm:p-12 border border-white shadow-sm animate-fade-up max-w-3xl mx-auto">
            <div className="text-5xl mb-4">📖</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-4" style={{ fontFamily: 'var(--font-fraunces)' }}>
              Every Tuesday, a new little tale.
            </h3>
            <p className="text-stone-600 leading-relaxed mb-6">
              Luca and his friends live in the cosy hollow at the edge of Whisperwood. Some days they go looking for honeycakes. Other days, the honeycakes find them. We&apos;re writing it all down — one short story at a time.
            </p>
            <div className="flex items-center gap-3 text-sm text-stone-500">
              <div className="flex -space-x-2">
                {FRIENDS.slice(0, 4).map((f) => (
                  <div key={f.name} className="w-8 h-8 rounded-full flex items-center justify-center text-base border-2 border-white"
                       style={{ background: f.color + '44' }}>
                    {f.emoji}
                  </div>
                ))}
              </div>
              <span>+ 2 more, on the way</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 text-center text-sm text-stone-500">
          <p className="mb-2">Made with 🧡 in a quiet corner.</p>
          <p className="text-xs">© Luca &amp; Friends · {new Date().getFullYear()}</p>
        </footer>
      </div>
    </main>
  );
}
