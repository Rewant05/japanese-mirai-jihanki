import HeroVendingAnimation from '@/components/HeroVendingAnimation';
import MachineCustomizer from '@/components/MachineCustomizer';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-brand-navy overflow-hidden flex items-center">
        <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-cyan/20 via-brand-navy to-brand-navy -z-10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-0">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8 animate-fade-in-up">
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold tracking-widest uppercase">
                次世代リテールAI
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                無人店舗の<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-blue-400">
                  あたらしい未来
                </span>
                へ
              </h1>
              <p className="text-lg text-brand-white/80 max-w-lg leading-relaxed">
                未来自販機は、AIとIoTを統合した次世代のスマート自販機ソリューション。完全キャッシュレス、リアルタイム在庫管理、需要予測AIで、24時間365日の新しい購買体験を提供します。
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/solutions" className="bg-brand-cyan text-brand-navy px-8 py-4 rounded-lg font-bold text-center hover:bg-white transition-colors shadow-[0_0_20px_rgba(0,229,255,0.3)]">
                  ソリューションを見る
                </Link>
                <Link href="/contact" className="px-8 py-4 rounded-lg font-bold text-center border border-white/20 hover:bg-white/10 transition-colors flex items-center justify-center group">
                  資料ダウンロード
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
              <div className="pt-4 flex items-center space-x-6 text-sm text-brand-white/60 font-medium">
                <div className="flex items-center"><svg className="w-4 h-4 text-brand-cyan mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> 完全キャッシュレス</div>
                <div className="flex items-center"><svg className="w-4 h-4 text-brand-cyan mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> AI需要予測</div>
                <div className="flex items-center"><svg className="w-4 h-4 text-brand-cyan mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> 24時間遠隔監視</div>
              </div>
            </div>
            
            <div className="relative">
              <HeroVendingAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* Customizer Section */}
      <section className="py-24 bg-brand-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">最適な構成をシミュレーション</h2>
            <p className="text-brand-graphite/80 max-w-2xl mx-auto">
              設置場所や目的に応じて、最適なハードウェアとソフトウェアの組み合わせをご提案します。
            </p>
          </div>
          
          <MachineCustomizer />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-brand-graphite text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-brand-cyan/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">IoT 在庫センサー</h3>
              <p className="text-brand-white/70 text-sm leading-relaxed">
                全商品スロットに重量・光学センサーを搭載。リアルタイムでの在庫把握により、機会損失を防ぎ最適な補充ルートを算出します。
              </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-brand-yellow/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">AI 売上予測</h3>
              <p className="text-brand-white/70 text-sm leading-relaxed">
                天候、曜日、時間帯、周辺イベントなどの外部データと過去の販売データを掛け合わせ、AIが高精度な売上予測と適正在庫を導き出します。
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">リモートダッシュボード</h3>
              <p className="text-brand-white/70 text-sm leading-relaxed">
                クラウド連携の統合ダッシュボードにより、機体の温度、決済端末の死活監視、売上速報を本部から一元管理。異常時は即座にアラートを発報します。
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
