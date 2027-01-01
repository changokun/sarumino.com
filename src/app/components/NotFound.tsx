import enchImg from "../../imports/ench.png";
import lspImg from "../../imports/lsp.png";
import bgImg from "../../imports/ls2.jpg";

export function NotFound() {
  return (
    <div className="relative h-[calc(100vh-73px)] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-xs"
        style={{ backgroundImage: `url(${bgImg})` }}
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <h1
          className="text-6xl md:text-8xl mb-12 text-white"
          style={{
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.8), 0 2px 4px rgba(0, 0, 0, 0.6)',
            fontFamily: "'Bungee', system-ui, sans-serif"
          }}
        >
          404 Not Found!
        </h1>
				<p className="text-2xl md:text-3xl text-white">This lousy site doesn’t have <em>anything!</em></p>

        {/* Floating Images Container */}
        <div className="relative w-full max-w-4xl h-96">
          {/* LSP Image - Floating Animation 2 (behind) */}
          <img
            src={lspImg}
            alt=""
            className="absolute floating-2"
            style={{
              right: '54%',
              top: '20%',
              maxWidth: '33vw',
              height: 'auto',
              zIndex: 1
            }}
          />

          {/* Enchantment Image - Floating Animation 1 (in front) */}
          <img
            src={enchImg}
            alt=""
            className="absolute floating-1"
            style={{
              left: '40%',
              top: '38%',
              maxWidth: '26vw',
              height: 'auto',
              zIndex: 2
            }}
          />
        </div>
      </div>
    </div>
  );
}
