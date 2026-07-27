export default function DashboardPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-brand-navy">リモートダッシュボード</h1>
            <p className="text-gray-500 mt-2">リモート監視ダッシュボード - ライブデモ</p>
          </div>
          <div className="text-sm font-medium text-brand-cyan bg-brand-navy px-3 py-1 rounded shadow">
            ● ライブ接続中
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { label: '本日売上', value: '¥142,500', trend: '+12.5%' },
            { label: '稼働台数', value: '42 / 45', trend: '93.3%' },
            { label: '要補充機体', value: '3', trend: '警戒' },
            { label: '決済エラー', value: '0', trend: '正常' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="text-sm text-gray-500 mb-2">{stat.label}</div>
              <div className="text-2xl font-bold text-brand-navy">{stat.value}</div>
              <div className={`text-xs mt-2 font-medium ${stat.trend === '正常' || stat.trend.includes('+') ? 'text-green-500' : stat.trend === '警戒' ? 'text-brand-red' : 'text-gray-400'}`}>
                {stat.trend}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-brand-navy mb-4">売上推移 (AI予測 vs 実績)</h2>
            <div className="h-64 flex items-end space-x-2">
              {[40, 70, 45, 90, 65, 85, 100, 50, 60, 80, 40, 70].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end group">
                  <div className="w-full bg-gray-100 rounded-t h-full relative">
                    <div 
                      className="absolute bottom-0 w-full bg-brand-cyan/80 rounded-t transition-all group-hover:bg-brand-cyan" 
                      style={{ height: `${h}%` }}
                    ></div>
                    <div 
                      className="absolute bottom-0 w-full border-t-2 border-brand-yellow z-10" 
                      style={{ bottom: `${h + (Math.random() * 20 - 10)}%` }}
                    ></div>
                  </div>
                  <div className="text-[10px] text-center text-gray-400 mt-2">{i*2}:00</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-brand-navy mb-4">機体アラート (メンテナンスアラート)</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-100">
                <div className="w-2 h-2 rounded-full bg-brand-red mt-1.5"></div>
                <div>
                  <div className="text-sm font-bold text-gray-800">在庫低下 (ID: TK-042)</div>
                  <div className="text-xs text-gray-500">渋谷駅前機 - 飲料カテゴリー残量15%</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                <div className="w-2 h-2 rounded-full bg-brand-yellow mt-1.5"></div>
                <div>
                  <div className="text-sm font-bold text-gray-800">温度異常検知 (ID: SN-011)</div>
                  <div className="text-xs text-gray-500">品川オフィス - 冷却モジュール確認推奨</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="w-2 h-2 rounded-full bg-gray-400 mt-1.5"></div>
                <div>
                  <div className="text-sm font-bold text-gray-800">定期メンテナンス (ID: YK-088)</div>
                  <div className="text-xs text-gray-500">横浜キャンパス - 明日14:00予定</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
