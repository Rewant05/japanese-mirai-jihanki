export default function ContactPage() {
  return (
    <div className="pt-24 pb-12 bg-brand-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">お問い合わせ</h1>
        <p className="text-gray-600 mb-12">
          導入のご相談、お見積り、資料請求など、お気軽にお問い合わせください。
        </p>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">会社名・組織名</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-cyan" placeholder="株式会社 未来自販機" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ご担当者名</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-cyan" placeholder="山田 太郎" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">メールアドレス</label>
              <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-cyan" placeholder="info@mirai-jihanki.jp" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">お問い合わせ種別</label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-cyan text-gray-700">
                <option>資料請求</option>
                <option>お見積りのご依頼</option>
                <option>デモのご予約</option>
                <option>その他</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">お問い合わせ内容</label>
              <textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-cyan" placeholder="ご要望やご質問をご記入ください..."></textarea>
            </div>

            <button type="button" className="w-full py-4 rounded-xl bg-brand-cyan text-brand-navy font-bold text-lg hover:bg-opacity-90 transition-opacity">
              送信する
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
