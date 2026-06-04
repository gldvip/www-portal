import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CC</span>
              </div>
              <span className="font-bold text-white text-lg">CCCode</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              专业的AI技术服务平台，提供AI工具安装服务与API接口服务，助力开发者高效使用AI能力。
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-white mb-4">产品服务</h3>
            <ul className="space-y-3">
              <li>
                <a href="https://ai.cccode.com.cn" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  AI工具安装服务
                </a>
              </li>
              <li>
                <a href="https://api.cccode.com.cn" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  API开放平台
                </a>
              </li>
              <li>
                <a href="https://ai.cccode.com.cn/tools" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  支持的AI工具
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">资源</h3>
            <ul className="space-y-3">
              <li>
                <a href="https://ai.cccode.com.cn/docs" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  使用教程
                </a>
              </li>
              <li>
                <a href="https://ai.cccode.com.cn/pricing" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  服务定价
                </a>
              </li>
              <li>
                <a href="https://ai.cccode.com.cn/contact" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  联系我们
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">联系方式</h3>
            <ul className="space-y-3">
              <li className="text-sm text-gray-400">
                📱 手机/微信：15234183071
              </li>
              <li className="text-sm text-gray-400">
                ⏰ 工作时间：9:00-22:00
              </li>
              <li className="text-sm text-gray-400">
                📧 联系邮箱：gldvip@qq.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} CCCode. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://ai.cccode.com.cn" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                ai.cccode.com.cn
              </a>
              <a href="https://api.cccode.com.cn" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                api.cccode.com.cn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
