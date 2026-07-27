'use client';

import { useState } from 'react';

type MachineType = 'オフィス向け' | '駅構内向け' | '学校向け' | '災害備蓄向け';
type PaymentMethod = 'ICカード' | 'QR決済' | 'クレジットカード' | '顔認証オプション';
type ProductCategory = '飲料' | '軽食' | '健康食品' | '防災用品';

export default function MachineCustomizer() {
  const [machine, setMachine] = useState<MachineType>('オフィス向け');
  const [payment, setPayment] = useState<PaymentMethod>('ICカード');
  const [category, setCategory] = useState<ProductCategory>('飲料');

  const getMachineName = () => {
    switch(machine) {
      case 'オフィス向け': return 'ミライボックス・ワン';
      case '駅構内向け': return 'ミライステーション・プロ';
      case '学校向け': return 'ミライキャンパス・ミニ';
      case '災害備蓄向け': return 'ミライ備蓄モデル';
    }
  };

  return (
    <div className="bg-brand-navy p-8 rounded-2xl text-white shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="grid md:grid-cols-2 gap-12 relative z-10">
        <div>
          <h2 className="text-3xl font-bold mb-8 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-brand-cyan text-brand-navy flex items-center justify-center mr-3 text-lg font-bold">1</span>
            ソリューション選択
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-white/70 mb-2">設置環境</label>
              <div className="grid grid-cols-2 gap-2">
                {['オフィス向け', '駅構内向け', '学校向け', '災害備蓄向け'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMachine(m as MachineType)}
                    className={`px-4 py-3 rounded-lg text-sm transition-all border ${machine === m ? 'bg-brand-cyan text-brand-navy border-brand-cyan font-bold shadow-[0_0_10px_rgba(0,229,255,0.3)]' : 'border-white/20 hover:border-white/50 text-white'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-white/70 mb-2">決済方法</label>
              <div className="grid grid-cols-2 gap-2">
                {['ICカード', 'QR決済', 'クレジットカード', '顔認証オプション'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPayment(p as PaymentMethod)}
                    className={`px-4 py-3 rounded-lg text-sm transition-all border ${payment === p ? 'bg-brand-yellow text-brand-navy border-brand-yellow font-bold shadow-[0_0_10px_rgba(255,196,0,0.3)]' : 'border-white/20 hover:border-white/50 text-white'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-white/70 mb-2">取扱商品</label>
              <div className="grid grid-cols-2 gap-2">
                {['飲料', '軽食', '健康食品', '防災用品'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c as ProductCategory)}
                    className={`px-4 py-3 rounded-lg text-sm transition-all border ${category === c ? 'bg-white text-brand-navy border-white font-bold' : 'border-white/20 hover:border-white/50 text-white'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="glass-card rounded-2xl p-8 w-full border-t border-l border-white/20 shadow-2xl bg-white/5 backdrop-blur-xl relative">
             <div className="absolute top-4 right-4 text-xs font-mono text-brand-cyan px-2 py-1 border border-brand-cyan/30 rounded bg-brand-cyan/10">ライブプレビュー</div>
             
             <h3 className="text-sm font-bold text-brand-white/50 mb-1 tracking-wider uppercase">おすすめモデル</h3>
             <p className="text-3xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-white">{getMachineName()}</p>
             
             <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-sm text-brand-white/70">設置環境</span>
                  <span className="font-medium text-white">{machine}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-sm text-brand-white/70">決済対応</span>
                  <span className="font-medium text-white">{payment}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-sm text-brand-white/70">最適化AIモジュール</span>
                  <span className="font-medium text-white">{category}特化型</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-sm text-brand-white/70">在庫管理 (IoT)</span>
                  <span className="font-medium text-brand-cyan flex items-center">
                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse mr-2"></span>
                    リアルタイム監視
                  </span>
                </div>
             </div>

             <div className="mt-8">
               <button className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-blue-500 text-brand-navy font-bold text-lg hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(0,229,255,0.4)]">
                 この構成で見積もりへ
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
