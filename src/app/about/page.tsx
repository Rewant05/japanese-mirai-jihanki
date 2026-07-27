export default function AboutPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-navy mb-8">企業情報</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-brand-navy mb-4 border-b pb-2">Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            「すべての場所に、最適な利便性を」
          </p>
          <p className="text-gray-600 leading-relaxed">
            私たちは、AIとIoTの力で自動販売機を「スマートな無人店舗」へと進化させます。キャッシュレス決済、リアルタイム在庫管理、需要予測AIを組み合わせることで、設置者には最大の収益を、利用者には最高の利便性を提供します。
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-brand-navy mb-4 border-b pb-2">会社概要</h2>
          <table className="w-full text-left">
            <tbody className="divide-y">
              <tr>
                <th className="py-4 text-gray-600 font-medium w-1/3">会社名</th>
                <td className="py-4 text-gray-900">株式会社 未来自販機 (Mirai Jihanki Inc.)</td>
              </tr>
              <tr>
                <th className="py-4 text-gray-600 font-medium">設立</th>
                <td className="py-4 text-gray-900">202X年4月1日</td>
              </tr>
              <tr>
                <th className="py-4 text-gray-600 font-medium">所在地</th>
                <td className="py-4 text-gray-900">〒150-0002 東京都渋谷区渋谷X-X-X 未来タワー</td>
              </tr>
              <tr>
                <th className="py-4 text-gray-600 font-medium">事業内容</th>
                <td className="py-4 text-gray-900">スマート自販機の開発・製造・販売、無人店舗システムの提供、IoTデータ分析</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
