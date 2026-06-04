import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-violet-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-r from-blue-400/20 to-violet-400/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-blue-700">平台已上线运行</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-gray-900">AI技术</span>
              <br />
              <span className="gradient-text">服务平台</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              CCCode 提供专业的AI工具安装服务与API开放平台，
              <br className="hidden sm:block" />
              一站式满足您的AI开发与使用需求
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://ai.cccode.com.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3.5 rounded-xl text-base font-medium hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-500/25 pulse-glow"
              >
                AI工具安装服务 →
              </a>
              <a
                href="https://api.cccode.com.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white text-gray-700 px-8 py-3.5 rounded-xl text-base font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                API开放平台 →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">产品与服务</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              两大核心产品，覆盖AI工具使用与API调用全场景
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* AI Service Card */}
            <div className="service-card group bg-white border border-gray-100 rounded-2xl p-8 hover:border-blue-200">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI工具安装服务</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                提供 Claude Code、Codex、OpenClaw（龙虾）等主流AI编程工具的专业安装与配置服务。10分钟快速上手，让AI成为您的编程利器。
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Claude Code</span>
                <span className="px-3 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">Codex</span>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">OpenClaw</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">¥19.9 <span className="text-sm font-normal text-gray-400">起</span></span>
                <a
                  href="https://ai.cccode.com.cn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors flex items-center gap-1"
                >
                  了解更多
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* API Platform Card */}
            <div className="service-card group bg-white border border-gray-100 rounded-2xl p-8 hover:border-violet-200">
              <div className="w-14 h-14 bg-violet-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-violet-100 transition-colors">
                <svg className="w-7 h-7 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API开放平台</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                兼容OpenAI格式的API接口服务，支持多种AI模型调用。提供完善的密钥管理、用量统计和计费系统，开箱即用。
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">OpenAI兼容</span>
                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">多模型支持</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium">用量统计</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">注册即用，按量计费</span>
                <a
                  href="https://api.cccode.com.cn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-600 text-sm font-medium hover:text-violet-700 transition-colors flex items-center gap-1"
                >
                  立即使用
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">为什么选择 CCCode</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              专注AI技术服务，为您提供稳定、高效、安全的服务体验
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: '快速部署',
                desc: 'AI工具10分钟完成安装配置，API接口注册即用，零门槛上手',
                color: 'blue',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: '稳定可靠',
                desc: '基于Cloudflare全球网络，服务高可用，数据安全有保障',
                color: 'emerald',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: '专业技术支持',
                desc: '一对一技术支持，工作日9:00-22:00在线响应，解决您的后顾之忧',
                color: 'violet',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: '价格透明',
                desc: 'AI工具安装低至¥19.9，API按量计费，无隐藏费用，性价比极高',
                color: 'amber',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                ),
                title: '持续更新',
                desc: '紧跟AI技术前沿，持续支持新工具、新模型，保持服务先进性',
                color: 'rose',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
                title: '详细教程',
                desc: '提供完整的使用教程和一键安装脚本，覆盖macOS、Linux、Windows',
                color: 'cyan',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 transition-all hover:shadow-sm"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  feature.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                  feature.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                  feature.color === 'violet' ? 'bg-violet-50 text-violet-600' :
                  feature.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                  feature.color === 'rose' ? 'bg-rose-50 text-rose-600' :
                  'bg-cyan-50 text-cyan-600'
                }`}>
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Tools */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">支持的AI工具</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              我们为主流AI编程工具提供专业安装服务
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Claude Code',
                desc: 'Anthropic出品的AI编程助手，终端原生，深度集成代码库',
                color: 'from-orange-500 to-red-500',
                tag: '热门',
              },
              {
                name: 'Codex',
                desc: 'OpenAI推出的云端AI编程代理，自动完成复杂编码任务',
                color: 'from-gray-700 to-gray-900',
                tag: '新品',
              },
              {
                name: 'OpenClaw',
                desc: '开源AI编程工具（龙虾），灵活可定制，社区活跃',
                color: 'from-emerald-500 to-teal-500',
                tag: '开源',
              },
            ].map((tool, i) => (
              <div key={i} className="text-center group">
                <div className={`w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                  <span className="text-white font-bold text-2xl">{tool.name.charAt(0)}</span>
                </div>
                <div className="inline-block bg-gray-100 text-gray-600 text-xs px-2.5 py-0.5 rounded-full mb-3">
                  {tool.tag}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{tool.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{tool.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://ai.cccode.com.cn/tools"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              查看所有工具详情
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-violet-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            开始您的AI之旅
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10">
            无论您是需要安装AI编程工具，还是接入AI API接口，
            <br className="hidden sm:block" />
            CCCode 都能为您提供专业、高效的服务
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://ai.cccode.com.cn/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white text-blue-700 px-8 py-3.5 rounded-xl text-base font-medium hover:bg-blue-50 transition-all"
            >
              联系我们
            </a>
            <a
              href="https://api.cccode.com.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-transparent text-white px-8 py-3.5 rounded-xl text-base font-medium border border-white/30 hover:bg-white/10 transition-all"
            >
              注册API账号
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
