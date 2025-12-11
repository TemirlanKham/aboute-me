export default function AboutMe() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12 border border-white/20">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-5xl font-bold mb-6 shadow-lg">
                ТХ
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Хамидуллин Темирлан
              </h1>
              <p className="text-purple-300 text-xl">21 год</p>
            </div>

            <div className="space-y-6 text-white">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                <h2 className="text-sm uppercase tracking-wider text-purple-300 mb-2">
                  Дата рождения
                </h2>
                <p className="text-2xl font-semibold">30 октября 2004</p>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                <h2 className="text-sm uppercase tracking-wider text-purple-300 mb-2">
                  Место рождения
                </h2>
                <p className="text-2xl font-semibold">Уральск, Казахстан</p>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                <h2 className="text-sm uppercase tracking-wider text-purple-300 mb-2">
                  О себе
                </h2>
                <p className="text-lg leading-relaxed text-gray-200">
                  Привет! Я Темирлан, мне 21 год. Родился в городе Уральск, Казахстан. 
                  Интересуюсь современными веб-технологиями и разработкой.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20 text-center">
              <p className="text-purple-300 text-sm">
                Создано с использованием Next.js и TypeScript
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}