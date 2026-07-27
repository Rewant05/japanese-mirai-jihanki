export default function PolicyPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-navy mb-8">プライバシーポリシー</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 prose max-w-none text-gray-700">
          <p className="mb-4">株式会社未来自販機（以下「当社」）は、お客様の個人情報の保護を最重要課題と位置づけ、以下の通りプライバシーポリシーを定めます。</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-brand-navy">1. 個人情報の収集と利用目的</h3>
          <p className="mb-4">当社は、以下の目的のために必要最小限の個人情報を収集し、利用します。</p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>スマート自販機における商品購入時の決済処理</li>
            <li>属性データに基づく需要予測およびサービス改善（個人を特定できないよう匿名化処理を実施）</li>
            <li>お問い合わせに対する回答およびサポート提供</li>
          </ul>

          <h3 className="text-xl font-bold mt-8 mb-4 text-brand-navy">2. セキュリティおよび顔認証データの取り扱い</h3>
          <p className="mb-4">顔認証オプションをご利用の場合、取得した顔特徴量データは決済認証のみに使用し、端末内で暗号化処理を行います。画像データそのものの保存は行わず、第三者への提供は一切いたしません。</p>

          <h3 className="text-xl font-bold mt-8 mb-4 text-brand-navy">3. お問い合わせ窓口</h3>
          <p>個人情報の取り扱いに関するお問い合わせは、お問い合わせフォームよりご連絡ください。</p>
        </div>
      </div>
    </div>
  );
}
