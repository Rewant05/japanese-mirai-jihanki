export default function MachinesPage() {
  const machines = [
    { name: 'ミライボックス・ワン', type: 'オフィス向け', desc: 'コンパクトな筐体に充実の機能。オフィス内の小さなスペースでも設置可能な標準モデル。', image: 'https://picsum.photos/seed/vending1/800/600' },
    { name: 'ミライステーション・プロ', type: '駅構内向け', desc: '大容量・高速処理対応モデル。ラッシュ時のピークタイムでもスムーズな購買体験を実現。', image: 'https://picsum.photos/seed/vending2/800/600' },
    { name: 'ミライキャンパス・ミニ', type: '学校向け', desc: '学生証（IC）連携機能を標準搭載。健康食品や文具などの多様な商品ラインナップに対応。', image: 'https://picsum.photos/seed/vending3/800/600' },
    { name: 'ミライ備蓄モデル', type: '災害備蓄向け', desc: 'オフグリッド稼働可能なバッテリー搭載。災害時には無料開放モードへ自動切り替え。', image: 'https://picsum.photos/seed/vending4/800/600' },
  ];

  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">製品一覧</h1>
        <p className="text-gray-600 mb-12 max-w-2xl">
          設置環境や用途に合わせて、最適なモデルをお選びいただけます。すべてのモデルで最新のIoTプラットフォームが標準搭載されています。
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {machines.map((machine, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
              <div className="h-64 relative flex items-center justify-center bg-gray-100 overflow-hidden">
                 <img 
                   src={machine.image} 
                   alt={machine.name}
                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                 <div className="absolute bottom-4 right-4 bg-brand-navy/90 text-brand-white text-sm font-medium px-3 py-1 rounded backdrop-blur-sm z-10">{machine.type}</div>
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-brand-navy mb-2">{machine.name}</h2>
                <p className="text-gray-600 mb-6">{machine.desc}</p>
                <button className="text-brand-cyan font-bold hover:text-brand-navy transition-colors flex items-center">
                  詳細を見る
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
