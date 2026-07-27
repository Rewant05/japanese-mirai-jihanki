export default function SolutionsPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">ソリューション</h1>
        <p className="text-gray-600 mb-12 max-w-2xl">
          多様なロケーションの課題を解決する、未来自販機のユースケースをご紹介します。
        </p>

        <div className="space-y-12">
          {/* Solution 1 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-brand-graphite p-8 flex items-center justify-center">
              <h2 className="text-3xl font-bold text-brand-cyan transform -rotate-12">オフィス</h2>
            </div>
            <div className="p-8 md:w-2/3">
              <h3 className="text-2xl font-bold text-brand-navy mb-4">オフィス向け「福利厚生」ソリューション</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                社員証（ICカード）と連携し、社員割引を自動適用。朝食やランチ難民を防ぐための軽食・弁当販売にも対応し、従業員満足度の向上に貢献します。
              </p>
              <ul className="list-disc pl-5 text-sm text-gray-500 space-y-1">
                <li>社員証決済連携</li>
                <li>賞味期限管理による自動割引</li>
                <li>利用データ分析による商品最適化</li>
              </ul>
            </div>
          </div>

          {/* Solution 2 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row-reverse">
            <div className="md:w-1/3 bg-brand-navy p-8 flex items-center justify-center">
              <h2 className="text-3xl font-bold text-brand-yellow transform rotate-12">駅</h2>
            </div>
            <div className="p-8 md:w-2/3">
              <h3 className="text-2xl font-bold text-brand-navy mb-4">交通機関向け「高速スループット」ソリューション</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                ラッシュ時の混雑を緩和するため、事前アプリ注文からのQR受け取りや、瞬時の顔認証決済を導入。0.5秒の最速ディスペンス機構で機会損失をゼロに近づけます。
              </p>
              <ul className="list-disc pl-5 text-sm text-gray-500 space-y-1">
                <li>顔認証/事前予約QR連携</li>
                <li>高速排出メカニズム</li>
                <li>AIによるピークタイム事前冷却</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
