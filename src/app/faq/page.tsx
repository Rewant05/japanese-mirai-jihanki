export default function FAQPage() {
  const faqs = [
    { q: '導入費用はどのくらいかかりますか？', a: '設置環境やモデル、決済オプションによって異なります。標準的なモデルの場合、初期費用ゼロから始められる月額プランもご用意しております。詳細はお見積りをご依頼ください。' },
    { q: '現金での決済は可能ですか？', a: '未来自販機は原則として完全キャッシュレス対応となっております。ICカード、各種QR決済、クレジットカードに対応しており、現金管理のコストとリスクを削減しています。' },
    { q: '商品の補充は誰が行いますか？', a: 'お客様ご自身で補充いただく「自社運用プラン」と、弊社提携パートナーが補充を代行する「フルサービスプラン」をお選びいただけます。' },
    { q: '故障時のサポート体制はどうなっていますか？', a: '全機体がクラウドに常時接続されており、異常を検知した場合は自動的にサポートセンターへ通知されます。リモートでの復旧が困難な場合は、全国の保守ネットワークから技術者を派遣します（24時間365日対応）。' },
  ];

  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">よくあるご質問</h1>
        <p className="text-gray-600 mb-12">
          未来自販機の導入や運用に関するよくあるご質問をまとめました。
        </p>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-brand-navy mb-3 flex items-start">
                <span className="text-brand-cyan mr-3 font-bold">Q.</span>
                {faq.q}
              </h3>
              <p className="text-gray-700 leading-relaxed flex items-start">
                <span className="text-gray-400 mr-3 font-bold">A.</span>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
