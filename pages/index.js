import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const checkSEO = async () => {
    if (!url) {
      setError('请输入URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/check-seo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (data.success) {
        setResults(data);
      } else {
        setError(data.error || '检查失败');
      }
    } catch (error) {
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pass': return 'text-green-600 bg-green-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'error': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pass': return '✓ 通过';
      case 'warning': return '⚠ 警告';
      case 'error': return '✗ 错误';
      default: return '未知';
    }
  };

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>SEO元标签检查器</title>
        <meta name="description" content="检查网页SEO元标签的完整性和优化建议" />
      </Head>

      <div className="container mx-auto px-4 py-4">
        {/* 头部 */}
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            SEO元标签检查器
          </h1>
          <p className="text-base text-gray-600">
            输入网页URL，快速检查SEO元标签设置并获得优化建议
          </p>
        </div>

        {/* 输入区域 */}
        <div className="max-w-2xl mx-auto mb-4">
          <div className="flex gap-3">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="请输入完整的网页URL (例如: https://example.com)"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              onKeyPress={(e) => e.key === 'Enter' && checkSEO()}
            />
            <button
              onClick={checkSEO}
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
            >
              {loading ? '检查中...' : '检查SEO'}
            </button>
          </div>
          {error && (
            <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* 结果区域 */}
        {results && (
          <div className="max-w-6xl mx-auto space-y-4">
            {/* 总分概览 */}
            <div className="bg-white rounded-lg shadow-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-900">检查结果</h2>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{results.score}/100</div>
                  <div className="text-xs text-gray-600">SEO评分</div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${results.score}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* 基础SEO标签 */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900">基础SEO标签</h3>
                
                {/* Title */}
                <div className="bg-white rounded-lg shadow p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">页面标题</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(results.results.title.status)}`}>
                      {getStatusText(results.results.title.status)}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-1">{results.results.title.value || '未设置'}</p>
                  <p className="text-xs text-gray-600">{results.results.title.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    字符数: {results.results.title.value?.length || 0} (建议: 30-60)
                  </p>
                </div>

                {/* Description */}
                <div className="bg-white rounded-lg shadow p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">页面描述</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(results.results.description.status)}`}>
                      {getStatusText(results.results.description.status)}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-1">{results.results.description.value || '未设置'}</p>
                  <p className="text-xs text-gray-600">{results.results.description.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    字符数: {results.results.description.value?.length || 0} (建议: 50-160)
                  </p>
                </div>

                {/* Canonical */}
                <div className="bg-white rounded-lg shadow p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">Canonical URL</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(results.results.canonical.status)}`}>
                      {getStatusText(results.results.canonical.status)}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-1 break-all">{results.results.canonical.value || '未设置'}</p>
                  <p className="text-xs text-gray-600">{results.results.canonical.message}</p>
                </div>
              </div>

              {/* 预览区域 */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900">预览效果</h3>
                
                {/* Google SERP预览 */}
                <div className="bg-white rounded-lg shadow p-3">
                  <h4 className="font-medium text-gray-900 mb-3 text-sm">Google搜索结果预览</h4>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <div className="text-blue-600 text-xs mb-1">{results.url}</div>
                    <div className="text-base font-medium text-gray-900 mb-1">
                      {truncateText(results.results.title.value, 60) || '页面标题'}
                    </div>
                    <div className="text-gray-600 text-xs">
                      {truncateText(results.results.description.value, 160) || '页面描述'}
                    </div>
                  </div>
                </div>

                {/* Open Graph预览 */}
                <div className="bg-white rounded-lg shadow p-3">
                  <h4 className="font-medium text-gray-900 mb-3 text-sm">社交媒体预览</h4>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                      {results.results.openGraph.image.value && (
                        <img 
                          src={results.results.openGraph.image.value} 
                          alt="OG预览"
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-1 text-sm">
                          {results.results.openGraph.title.value || results.results.title.value || '标题'}
                        </div>
                        <div className="text-xs text-gray-600">
                          {results.results.openGraph.description.value || results.results.description.value || '描述'}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{results.url}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 详细结果 */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-lg font-bold text-gray-900 mb-3">详细检查结果</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Open Graph */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 text-sm">Open Graph标签</h4>
                  <div className="space-y-2">
                    {Object.entries(results.results.openGraph).map(([key, item]) => (
                      <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <div className="font-medium text-gray-900 capitalize text-xs">{key}</div>
                          <div className="text-xs text-gray-600 truncate max-w-xs">{item.value || '未设置'}</div>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                          {getStatusText(item.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Twitter Card */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 text-sm">Twitter Card标签</h4>
                  <div className="space-y-2">
                    {Object.entries(results.results.twitterCard).map(([key, item]) => (
                      <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <div className="font-medium text-gray-900 capitalize text-xs">{key}</div>
                          <div className="text-xs text-gray-600 truncate max-w-xs">{item.value || '未设置'}</div>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                          {getStatusText(item.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}