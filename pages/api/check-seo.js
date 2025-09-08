import axios from 'axios';
import * as cheerio from 'cheerio';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    // 获取网页HTML
    const response = await axios.get(url, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const $ = cheerio.load(response.data);

    // 提取SEO标签
    const title = $('title').text().trim();
    const description = $('meta[name="description"]').attr('content') || '';
    const canonical = $('link[rel="canonical"]').attr('href') || '';
    
    // Open Graph标签
    const ogTitle = $('meta[property="og:title"]').attr('content') || '';
    const ogDescription = $('meta[property="og:description"]').attr('content') || '';
    const ogImage = $('meta[property="og:image"]').attr('content') || '';
    const ogUrl = $('meta[property="og:url"]').attr('content') || '';

    // Twitter Card标签
    const twitterCard = $('meta[name="twitter:card"]').attr('content') || '';
    const twitterTitle = $('meta[name="twitter:title"]').attr('content') || '';
    const twitterDescription = $('meta[name="twitter:description"]').attr('content') || '';
    const twitterImage = $('meta[name="twitter:image"]').attr('content') || '';

    // 校验规则
    const results = {
      title: {
        value: title,
        status: validateTitle(title),
        message: getTitleMessage(title)
      },
      description: {
        value: description,
        status: validateDescription(description),
        message: getDescriptionMessage(description)
      },
      canonical: {
        value: canonical,
        status: validateCanonical(canonical),
        message: getCanonicalMessage(canonical)
      },
      openGraph: {
        title: {
          value: ogTitle,
          status: ogTitle ? 'pass' : 'error',
          message: ogTitle ? 'Open Graph标题存在' : '缺少Open Graph标题'
        },
        description: {
          value: ogDescription,
          status: ogDescription ? 'pass' : 'error',
          message: ogDescription ? 'Open Graph描述存在' : '缺少Open Graph描述'
        },
        image: {
          value: ogImage,
          status: ogImage ? 'pass' : 'warning',
          message: ogImage ? 'Open Graph图片存在' : '建议添加Open Graph图片'
        },
        url: {
          value: ogUrl,
          status: ogUrl ? 'pass' : 'warning',
          message: ogUrl ? 'Open Graph URL存在' : '建议添加Open Graph URL'
        }
      },
      twitterCard: {
        card: {
          value: twitterCard,
          status: twitterCard ? 'pass' : 'warning',
          message: twitterCard ? 'Twitter Card类型存在' : '建议添加Twitter Card类型'
        },
        title: {
          value: twitterTitle,
          status: twitterTitle ? 'pass' : 'error',
          message: twitterTitle ? 'Twitter标题存在' : '缺少Twitter标题'
        },
        description: {
          value: twitterDescription,
          status: twitterDescription ? 'pass' : 'error',
          message: twitterDescription ? 'Twitter描述存在' : '缺少Twitter描述'
        },
        image: {
          value: twitterImage,
          status: twitterImage ? 'pass' : 'warning',
          message: twitterImage ? 'Twitter图片存在' : '建议添加Twitter图片'
        }
      }
    };

    // 计算总分
    const totalScore = calculateScore(results);

    res.status(200).json({
      success: true,
      url,
      results,
      score: totalScore,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('SEO检查错误:', error);
    res.status(500).json({
      success: false,
      error: '无法获取网页内容，请检查URL是否正确'
    });
  }
}

// 校验函数
function validateTitle(title) {
  if (!title) return 'error';
  const length = title.length;
  if (length >= 30 && length <= 60) return 'pass';
  return 'warning';
}

function validateDescription(description) {
  if (!description) return 'error';
  const length = description.length;
  if (length >= 50 && length <= 160) return 'pass';
  return 'warning';
}

function validateCanonical(canonical) {
  if (!canonical) return 'error';
  try {
    new URL(canonical);
    return 'pass';
  } catch {
    return 'error';
  }
}

// 消息函数
function getTitleMessage(title) {
  if (!title) return '页面标题缺失，这是SEO的重要元素';
  const length = title.length;
  if (length < 30) return `标题过短(${length}字符)，建议30-60字符`;
  if (length > 60) return `标题过长(${length}字符)，建议30-60字符`;
  return '标题长度适中';
}

function getDescriptionMessage(description) {
  if (!description) return '页面描述缺失，影响搜索结果展示';
  const length = description.length;
  if (length < 50) return `描述过短(${length}字符)，建议50-160字符`;
  if (length > 160) return `描述过长(${length}字符)，建议50-160字符`;
  return '描述长度适中';
}

function getCanonicalMessage(canonical) {
  if (!canonical) return '缺少Canonical标签，可能导致重复内容问题';
  try {
    new URL(canonical);
    return 'Canonical标签设置正确';
  } catch {
    return 'Canonical URL格式不正确';
  }
}

// 计算总分
function calculateScore(results) {
  let score = 0;
  
  // Title 30%
  if (results.title.status === 'pass') score += 30;
  else if (results.title.status === 'warning') score += 15;
  
  // Description 25%
  if (results.description.status === 'pass') score += 25;
  else if (results.description.status === 'warning') score += 12;
  
  // Canonical 15%
  if (results.canonical.status === 'pass') score += 15;
  else if (results.canonical.status === 'warning') score += 7;
  
  // Open Graph 15%
  const ogScore = Object.values(results.openGraph).reduce((sum, item) => {
    return sum + (item.status === 'pass' ? 1 : item.status === 'warning' ? 0.5 : 0);
  }, 0) / 4 * 15;
  score += ogScore;
  
  // Twitter Card 15%
  const twitterScore = Object.values(results.twitterCard).reduce((sum, item) => {
    return sum + (item.status === 'pass' ? 1 : item.status === 'warning' ? 0.5 : 0);
  }, 0) / 4 * 15;
  score += twitterScore;
  
  return Math.round(score);
}