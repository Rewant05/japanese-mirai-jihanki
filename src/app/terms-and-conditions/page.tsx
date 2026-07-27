export default function TermsPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-navy mb-8">利用規約</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 prose max-w-none text-gray-700">
          <p className="mb-4">本規約は、株式会社未来自販機が提供するスマート自販機および関連システム（以下「本サービス」）の利用条件を定めるものです。</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-brand-navy">第1条（適用）</h3>
          <p className="mb-4">本規約は、本サービスの利用に関する当社と利用者との間のあらゆる関係に適用されるものとします。</p>

          <h3 className="text-xl font-bold mt-8 mb-4 text-brand-navy">第2条（決済について）</h3>
          <p className="mb-4">本サービスにおける商品の購入には、当社が指定するキャッシュレス決済手段をご利用いただけます。通信障害等により決済が完了しなかった場合、商品の提供は行われません。</p>

          <h3 className="text-xl font-bold mt-8 mb-4 text-brand-navy">第3条（免責事項）</h3>
          <p className="mb-4">当社は、天災地変、通信回線の障害、その他当社の責に帰さない事由により本サービスの提供が遅延または不能となった場合、これにより生じた損害について一切の責任を負いません。</p>
        </div>
      </div>
    </div>
  );
}
