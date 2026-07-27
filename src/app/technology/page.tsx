export default function TechnologyPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">テクノロジー</h1>
        <p className="text-gray-600 mb-12 max-w-2xl">
          ハードウェアとソフトウェアが高度に統合された、未来自販機のコア技術。
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-brand-navy rounded-2xl p-8 text-white h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/20 rounded-full blur-2xl"></div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <svg className="w-6 h-6 mr-3 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                AI 需要予測
              </h2>
              <p className="text-brand-white/80 leading-relaxed mb-6">
                過去の販売履歴に加え、リアルタイムの気象データや人流データを解析。ディープラーニングを用いて「いつ」「何が」「どれくらい」売れるかを高精度に予測します。
              </p>
              <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-brand-cyan border border-white/10">
                &gt; データセット解析中...<br/>
                &gt; 天候: 曇り, 24°C<br/>
                &gt; 時間: 14:00 (ピークタイム接近中)<br/>
                &gt; 予測: コーヒー (+45%), 水 (-10%)
              </div>
            </div>
          </div>

          <div>
            <div className="bg-brand-graphite rounded-2xl p-8 text-white h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/20 rounded-full blur-2xl"></div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <svg className="w-6 h-6 mr-3 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
                スマート IoT エッジノード
              </h2>
              <p className="text-brand-white/80 leading-relaxed mb-6">
                機体内に組み込まれたエッジAIノードが、各センサーからの膨大なデータをミリ秒単位で処理。クラウドの遅延を気にすることなく、瞬時の決済と排出を実現します。
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm border-b border-white/10 pb-2">
                  <span className="w-2 h-2 rounded-full bg-brand-yellow mr-3"></span>
                  光学式・重量式ハイブリッド在庫センサー
                </li>
                <li className="flex items-center text-sm border-b border-white/10 pb-2">
                  <span className="w-2 h-2 rounded-full bg-brand-yellow mr-3"></span>
                  省電力コンプレッサー連携制御
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 rounded-full bg-brand-yellow mr-3"></span>
                  多重化されたセキュアなLTE通信網
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
