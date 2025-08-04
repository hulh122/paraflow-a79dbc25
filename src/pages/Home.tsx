import { useState, useEffect } from 'react';

interface GridControls {
  columnGrid: boolean;
  baselineGrid: boolean;
  verticalRhythm: boolean;
  marginReference: boolean;
}

function Home() {
  const [gridControls, setGridControls] = useState<GridControls>({
    columnGrid: false,
    baselineGrid: false,
    verticalRhythm: false,
    marginReference: false,
  });

  const [currentBreakpoint, setCurrentBreakpoint] = useState('Desktop');

  const handleGridToggle = (control: keyof GridControls) => {
    setGridControls(prev => ({
      ...prev,
      [control]: !prev[control]
    }));
  };

  useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCurrentBreakpoint('Mobile');
      } else if (width < 768) {
        setCurrentBreakpoint('Small');
      } else if (width < 1024) {
        setCurrentBreakpoint('Tablet');
      } else if (width < 1280) {
        setCurrentBreakpoint('Laptop');
      } else {
        setCurrentBreakpoint('Desktop');
      }
    };

    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Reference Controls */}
      <div className="fixed top-4 left-4 bg-white p-4 border border-gray-200 rounded-lg shadow-md z-50">
        <h4 className="text-sm font-medium mb-3 text-gray-700">参考线控制</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={gridControls.columnGrid}
              onChange={() => handleGridToggle('columnGrid')}
              className="rounded"
            />
            <span className="text-sm">12列网格</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={gridControls.baselineGrid}
              onChange={() => handleGridToggle('baselineGrid')}
              className="rounded"
            />
            <span className="text-sm">基线网格</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={gridControls.verticalRhythm}
              onChange={() => handleGridToggle('verticalRhythm')}
              className="rounded"
            />
            <span className="text-sm">垂直韵律</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={gridControls.marginReference}
              onChange={() => handleGridToggle('marginReference')}
              className="rounded"
            />
            <span className="text-sm">边距参考</span>
          </label>
        </div>
      </div>

      {/* Breakpoint Indicator */}
      <div className="fixed top-4 right-4 bg-blue-100 px-3 py-1 rounded text-sm text-blue-700 z-40 font-medium">
        {currentBreakpoint}
      </div>

      {/* Grid Overlay */}
      {gridControls.columnGrid && (
        <div className="fixed inset-0 pointer-events-none z-10">
          <div className="max-w-[1200px] mx-auto h-full grid grid-cols-12 gap-6 px-6">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="bg-blue-100 bg-opacity-30 border-l border-r border-blue-200" />
            ))}
          </div>
        </div>
      )}

      {/* Baseline Grid */}
      {gridControls.baselineGrid && (
        <div
          className="fixed inset-0 pointer-events-none z-10"
          style={{
            backgroundImage: 'linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '1px 8px'
          }}
        />
      )}

      {/* Vertical Rhythm */}
      {gridControls.verticalRhythm && (
        <div
          className="fixed inset-0 pointer-events-none z-10"
          style={{
            backgroundImage: `
              linear-gradient(to bottom, rgba(34, 197, 94, 0.15) 2px, transparent 2px),
              linear-gradient(to bottom, rgba(34, 197, 94, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '1px 32px, 1px 16px'
          }}
        />
      )}

      {/* Margin Reference */}
      {gridControls.marginReference && (
        <div className="fixed inset-0 pointer-events-none z-10">
          <div className="max-w-[1200px] mx-auto h-full relative px-6">
            {/* Left and Right Margins */}
            <div className="absolute left-0 top-0 w-6 h-full border-l-2 border-r-2 border-red-300 border-dashed bg-red-50 bg-opacity-20" />
            <div className="absolute right-0 top-0 w-6 h-full border-l-2 border-r-2 border-red-300 border-dashed bg-red-50 bg-opacity-20" />
            {/* Top and Bottom Safe Areas */}
            <div className="absolute left-6 right-6 top-0 h-12 border-t-2 border-b-2 border-red-300 border-dashed bg-red-50 bg-opacity-20" />
            <div className="absolute left-6 right-6 bottom-0 h-12 border-t-2 border-b-2 border-red-300 border-dashed bg-red-50 bg-opacity-20" />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 relative z-20">
        {/* Header Section */}
        <div className="pt-12 pb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">设计参考线系统</h1>
          <p className="text-lg text-gray-600">Design Reference Grid System</p>
        </div>

        {/* Grid System Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">12列网格系统</h2>
            <p className="text-base mb-4 text-gray-700 leading-relaxed">
              采用12列栅格系统，提供灵活的布局选项。列间距为24px，适合各种设计需求。
            </p>
            <ul className="text-sm text-gray-600 space-y-1 pl-5 list-disc">
              <li>最大宽度: 1200px</li>
              <li>列间距: 24px</li>
              <li>左右边距: 24px</li>
              <li>支持响应式布局</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">基线网格</h2>
            <p className="text-base mb-4 text-gray-700 leading-relaxed">
              8px基础单位的基线网格，确保垂直对齐的一致性。
            </p>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• 基础单位: 8px</p>
              <p>• 垂直韵律: 16px/32px</p>
              <p>• 行高倍数: 1.5</p>
            </div>
          </div>
        </div>

        {/* Typography Scale */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">字体大小参考</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h3 className="text-4xl mb-2">标题 1 (36px)</h3>
              <p className="text-sm text-gray-600">用于页面主标题</p>
            </div>
            <div>
              <h3 className="text-3xl mb-2">标题 2 (30px)</h3>
              <p className="text-sm text-gray-600">用于章节标题</p>
            </div>
            <div>
              <h3 className="text-2xl mb-2">标题 3 (24px)</h3>
              <p className="text-sm text-gray-600">用于小节标题</p>
            </div>
            <div>
              <h3 className="text-xl mb-2">标题 4 (20px)</h3>
              <p className="text-sm text-gray-600">用于组件标题</p>
            </div>
            <div>
              <p className="text-base mb-2">正文 (16px)</p>
              <p className="text-sm text-gray-600">用于主要内容</p>
            </div>
            <div>
              <p className="text-sm mb-2">小文本 (14px)</p>
              <p className="text-sm text-gray-600">用于辅助信息</p>
            </div>
          </div>
        </div>

        {/* Spacing Reference */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">间距参考系统</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="bg-blue-100 p-1 rounded mb-2">
                <span className="text-sm">XS - 4px</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-2 rounded mb-2">
                <span className="text-sm">SM - 8px</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 p-4 rounded mb-2">
                <span className="text-sm">MD - 16px</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 p-6 rounded mb-2">
                <span className="text-sm">LG - 24px</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-8 rounded mb-2">
                <span className="text-sm">XL - 32px</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 p-12 rounded mb-2">
                <span className="text-sm">XXL - 48px</span>
              </div>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">颜色参考板</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            <div className="text-center">
              <div className="w-full h-16 bg-blue-500 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#007bff</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-gray-500 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#6c757d</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-green-500 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#28a745</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-red-500 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#dc3545</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-yellow-400 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#ffc107</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-cyan-500 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#17a2b8</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-gray-100 rounded mb-2 border border-gray-200"></div>
              <span className="text-xs text-gray-600">#f8f9fa</span>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-gray-800 rounded mb-2"></div>
              <span className="text-xs text-gray-600">#343a40</span>
            </div>
          </div>
        </div>

        {/* Usage Instructions */}
        <div className="bg-gray-50 p-8 rounded-lg mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">使用说明</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-medium mb-2 text-gray-800">网格对齐</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                所有元素应对齐到12列网格系统。使用grid-column属性来控制元素跨越的列数。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2 text-gray-800">垂直韵律</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                保持8px的基础单位，确保所有间距、高度都是8的倍数。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2 text-gray-800">响应式设计</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                在不同设备上调整网格布局，保持设计的一致性和可读性。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;