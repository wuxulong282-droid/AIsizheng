import React from 'react';

function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/hero-icon.png"
                alt="青思伴学"
                className="w-10 h-10"
                style={{ borderRadius: '10px', objectFit: 'cover' }}
              />
              <span className="text-lg font-bold text-gradient">青思伴学</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              青思伴学 AI思政公益平台，致力于运用人工智能技术推动思政教育创新，
              服务大中小学一体化思政建设，助力红色文化传播与青少年健康成长。
            </p>
          </div>
          <div>
            <h3 className="text-gray-800 font-medium mb-4">快速链接</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>思政小老师</p>
              <p>红色时光机</p>
              <p>青听小树洞</p>
              <p>双线益学坊</p>
            </div>
          </div>
          <div>
            <h3 className="text-gray-800 font-medium mb-4">关于我们</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>互联网+创新创业大赛</p>
              <p>AI赋能思政教育</p>
              <p>公益服务项目</p>
              <p>大中小学一体化</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>© 2024 青思伴学 AI思政公益平台 | 互联网+创新创业大赛参赛项目</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
