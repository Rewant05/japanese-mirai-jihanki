import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 text-brand-navy shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl tracking-tight text-brand-navy">
              未来自販機
            </Link>
            <span className="ml-2 text-xs text-gray-500 hidden sm:block">Mirai Jihanki</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="/about" className="text-gray-700 hover:text-brand-cyan transition-colors text-sm font-medium">企業情報</Link>
            <Link href="/machines" className="text-gray-700 hover:text-brand-cyan transition-colors text-sm font-medium">製品一覧</Link>
            <Link href="/technology" className="text-gray-700 hover:text-brand-cyan transition-colors text-sm font-medium">テクノロジー</Link>
            <Link href="/solutions" className="text-gray-700 hover:text-brand-cyan transition-colors text-sm font-medium">ソリューション</Link>
          </div>
          <div className="hidden md:flex">
            <Link href="/contact" className="bg-brand-navy text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-brand-cyan hover:text-brand-navy transition-colors shadow-sm">
              お問い合わせ
            </Link>
          </div>
          {/* Mobile menu button could be added here later */}
        </div>
      </div>
    </nav>
  );
}
