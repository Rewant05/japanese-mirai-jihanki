import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-brand-white/80 py-12 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold text-brand-cyan mb-4">未来自販機</h3>
            <p className="text-sm">
              次世代の無人店舗・スマート自販機ソリューション。AIとIoTでリテールの未来を創造します。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">製品</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/machines" className="hover:text-brand-cyan">ミライボックス・ワン</Link></li>
              <li><Link href="/machines" className="hover:text-brand-cyan">ミライステーション・プロ</Link></li>
              <li><Link href="/machines" className="hover:text-brand-cyan">ミライキャンパス・ミニ</Link></li>
              <li><Link href="/machines" className="hover:text-brand-cyan">ミライ備蓄モデル</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">会社情報</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-brand-cyan">企業情報</Link></li>
              <li><Link href="/technology" className="hover:text-brand-cyan">テクノロジー</Link></li>
              <li><Link href="/solutions" className="hover:text-brand-cyan">導入事例</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">法的情報とサポート</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-brand-cyan">お問い合わせ</Link></li>
              <li><Link href="/faq" className="hover:text-brand-cyan">よくあるご質問 (FAQ)</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-brand-cyan">プライバシーポリシー</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-brand-cyan">利用規約</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} 株式会社 未来自販機 無断複写・転載を禁じます。</p>
        </div>
      </div>
    </footer>
  );
}
