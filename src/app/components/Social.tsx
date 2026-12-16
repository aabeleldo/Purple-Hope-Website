const INSTAGRAM_URL = 'https://www.instagram.com/purplehope.ca/';
const POSTER = '/images/poster.png';

export default function Social() {
  return (
<section id="social" className="bg-zinc-900 text-white py-24 px-6 md:px-10 scroll-mt-20">      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-zinc-700 hover:border-purple-500 transition-colors">
          <img src={POSTER} alt="Purple Hope campaign poster" className="w-full h-auto" />
        </a>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-purple-400 mb-4">Stay connected</p>
          <h2 className="text-4xl md:text-6xl leading-tight mb-6" style={{ fontFamily: 'var(--font-bebas)' }}>
            Check Out Our Instagram
          </h2>
          <div className="w-16 h-1 bg-purple-500 mb-6" />
          <p className="text-gray-300 leading-relaxed mb-8">
            Follow along for campaign updates, upcoming events and ways to help. Even a share goes a long way.
          </p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-purple-600 to-blue-400 hover:opacity-90 px-8 py-3 rounded-full font-bold uppercase text-sm tracking-wide transition-opacity">
            Follow @purplehope.ca
          </a>
        </div>
      </div>
    </section>
  );
}