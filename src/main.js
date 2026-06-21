const categories = [
  { id: 'all', name: '全部工具', icon: '✦' },
  { id: 'writing', name: 'AI写作', icon: '✎' },
  { id: 'image', name: 'AI绘图', icon: '◇' },
  { id: 'video', name: 'AI视频', icon: '▶' },
  { id: 'website', name: 'AI建站', icon: '⌘' },
  { id: 'money', name: 'AI副业赚钱', icon: '¥' },
]

// 新增工具时，复制下面任意一条数据并修改内容即可。
const tools = [
  { name: 'ChatGPT', category: 'writing', mark: 'CG', color: '#111827', desc: '全能型 AI 助手，能写文案、改文章、做策划和头脑风暴。', people: '所有新手', scene: '公众号、小红书、脚本', url: 'https://chatgpt.com', badge: '热门' },
  { name: 'Claude', category: 'writing', mark: 'CL', color: '#d97757', desc: '擅长理解长文和自然表达，适合润色、总结与深度写作。', people: '内容创作者', scene: '长文、报告、资料整理', url: 'https://claude.ai', badge: '推荐' },
  { name: 'Kimi', category: 'writing', mark: 'KM', color: '#191919', desc: '中文友好，能阅读长文件和网页，快速提炼重点并辅助创作。', people: '中文用户', scene: '资料总结、选题、写作', url: 'https://kimi.com' },
  { name: '豆包', category: 'writing', mark: '豆', color: '#3b82f6', desc: '简单易用的中文 AI 助手，适合日常对话、写作和内容改写。', people: '零基础用户', scene: '短文案、改写、问答', url: 'https://www.doubao.com' },
  { name: '通义', category: 'writing', mark: '通', color: '#6d4aff', desc: '阿里旗下 AI 助手，可处理写作、阅读、办公和多模态任务。', people: '职场与电商人群', scene: '办公、电商文案、总结', url: 'https://tongyi.aliyun.com' },
  { name: 'Notion AI', category: 'writing', mark: 'N', color: '#050505', desc: '把 AI 直接放进笔记和知识库，边整理边生成内容。', people: '知识工作者', scene: '笔记、计划、内容库', url: 'https://www.notion.com/product/ai' },

  { name: 'Midjourney', category: 'image', mark: 'MJ', color: '#111827', desc: '高质量 AI 绘图工具，擅长艺术感强、细节丰富的视觉作品。', people: '设计与创意人群', scene: '海报、配图、概念图', url: 'https://www.midjourney.com', badge: '热门' },
  { name: 'DALL·E', category: 'image', mark: 'D·E', color: '#10a37f', desc: '用自然语言生成和编辑图片，适合快速把创意变成画面。', people: '所有新手', scene: '文章配图、创意素材', url: 'https://chatgpt.com' },
  { name: 'Stable Diffusion', category: 'image', mark: 'SD', color: '#8b5cf6', desc: '开放灵活的图像生成生态，可深度定制画风和工作流。', people: '进阶创作者', scene: '定制插画、批量出图', url: 'https://stability.ai' },
  { name: 'Ideogram', category: 'image', mark: 'ID', color: '#ff5f4a', desc: '文字排版能力突出的 AI 绘图工具，做带字海报尤其方便。', people: '营销与自媒体人', scene: '海报、Logo、封面', url: 'https://ideogram.ai', badge: '推荐' },
  { name: 'Canva AI', category: 'image', mark: 'CA', color: '#7d2ae8', desc: '模板、设计和 AI 生图一体化，不会设计也能快速做成品。', people: '设计零基础', scene: '社媒图、简历、海报', url: 'https://www.canva.com/ai-image-generator/' },
  { name: '即梦 AI', category: 'image', mark: '即', color: '#14b8a6', desc: '中文提示词友好的图片与视频创作平台，审美风格丰富。', people: '中文创作者', scene: '国风图、封面、短视频', url: 'https://jimeng.jianying.com' },

  { name: 'Runway', category: 'video', mark: 'R', color: '#111111', desc: '专业级 AI 视频生成与编辑平台，可从文字或图片生成视频。', people: '视频创作者', scene: '广告、短片、特效', url: 'https://runwayml.com', badge: '热门' },
  { name: '可灵 AI', category: 'video', mark: '可', color: '#2563eb', desc: '国产 AI 视频生成工具，支持文生视频和图生视频。', people: '中文视频创作者', scene: '短片、商品展示、运镜', url: 'https://klingai.com', badge: '推荐' },
  { name: 'Pika', category: 'video', mark: 'P', color: '#9333ea', desc: '轻量有趣的 AI 视频工具，适合制作创意特效和社媒短视频。', people: '短视频新手', scene: '特效、转场、创意短片', url: 'https://pika.art' },
  { name: 'HeyGen', category: 'video', mark: 'HG', color: '#6366f1', desc: '用数字人和 AI 配音快速制作口播视频，支持多语言。', people: '知识博主与商家', scene: '口播、课程、产品介绍', url: 'https://www.heygen.com' },
  { name: 'Luma Dream Machine', category: 'video', mark: 'LU', color: '#242424', desc: '快速生成电影感动态画面，适合视觉灵感和镜头创作。', people: '视觉创作者', scene: '氛围短片、创意镜头', url: 'https://lumalabs.ai/dream-machine' },
  { name: '剪映', category: 'video', mark: '剪', color: '#111827', desc: '集剪辑、字幕、配音与 AI 功能于一体，中文创作门槛低。', people: '所有视频新手', scene: '短视频、口播、Vlog', url: 'https://www.capcut.cn' },

  { name: 'Framer', category: 'website', mark: 'F', color: '#0055ff', desc: '用 AI 和可视化编辑器快速生成高颜值网站，无需写代码。', people: '设计师与自由职业者', scene: '作品集、落地页、官网', url: 'https://www.framer.com', badge: '热门' },
  { name: 'Webflow', category: 'website', mark: 'W', color: '#4353ff', desc: '专业的可视化建站平台，兼顾设计自由度和正式上线能力。', people: '进阶建站用户', scene: '企业站、作品集、博客', url: 'https://webflow.com' },
  { name: 'Wix AI', category: 'website', mark: 'Wi', color: '#0c0c0c', desc: '回答几个问题即可生成完整网站，功能和模板都很丰富。', people: '小商家与个体户', scene: '官网、预约、商店', url: 'https://www.wix.com/ai-website-builder' },
  { name: 'Durable', category: 'website', mark: 'D', color: '#5965f2', desc: '专为小生意设计的 AI 建站工具，几分钟生成网站和文案。', people: '本地商家与服务者', scene: '业务官网、获客页面', url: 'https://durable.co' },
  { name: 'WordPress.com AI', category: 'website', mark: 'WP', color: '#21759b', desc: '成熟的博客与网站平台，AI 辅助生成内容和网站结构。', people: '博主与长期运营者', scene: '博客、内容站、品牌站', url: 'https://wordpress.com/ai-website-builder/' },
  { name: 'v0', category: 'website', mark: 'v0', color: '#111111', desc: '把一句话变成网页界面，适合快速制作产品原型和页面。', people: '产品人与进阶用户', scene: '原型、工具页、落地页', url: 'https://v0.dev', badge: '推荐' },

  { name: '小红书', category: 'money', mark: '小', color: '#ff2442', desc: '用 AI 辅助选题、文案和配图，持续经营内容并探索变现。', people: '内容副业新手', scene: '种草、引流、品牌合作', url: 'https://www.xiaohongshu.com', badge: '新手友好' },
  { name: '闲鱼', category: 'money', mark: '闲', color: '#ffcf00', desc: '可出售 AI 设计、文案、简历优化等轻量数字服务。', people: '国内接单新手', scene: '技能服务、数字产品', url: 'https://www.goofish.com' },
  { name: 'Fiverr', category: 'money', mark: 'fi', color: '#1dbf73', desc: '国际自由职业服务平台，可上架 AI 绘图、写作与视频服务。', people: '有基础英语的人', scene: '海外接单、出售服务', url: 'https://www.fiverr.com', badge: '热门' },
  { name: 'Upwork', category: 'money', mark: 'up', color: '#14a800', desc: '全球自由职业平台，适合寻找内容、设计、开发等长期项目。', people: '有作品集的接单者', scene: '远程项目、长期客户', url: 'https://www.upwork.com' },
  { name: 'Gumroad', category: 'money', mark: 'G', color: '#ff90e8', desc: '简单上架并售卖电子书、提示词、模板等数字产品。', people: '数字产品创作者', scene: '卖模板、教程、素材', url: 'https://gumroad.com', badge: '推荐' },
  { name: 'Etsy', category: 'money', mark: 'E', color: '#f1641e', desc: '面向全球的创意商品平台，可销售可打印素材和数字设计。', people: '设计与手作创作者', scene: '数字下载、定制设计', url: 'https://www.etsy.com' },
]

const categoryMap = Object.fromEntries(categories.map((item) => [item.id, item]))
const tabs = document.querySelector('#categoryTabs')
const grid = document.querySelector('#toolsGrid')
const searchInput = document.querySelector('#searchInput')
const emptyState = document.querySelector('#emptyState')
const visibleCount = document.querySelector('#visibleCount')
let activeCategory = 'all'

function renderTabs() {
  tabs.innerHTML = categories.map((item) => `
    <button class="category-tab ${item.id === activeCategory ? 'active' : ''}" type="button" role="tab" aria-selected="${item.id === activeCategory}" data-category="${item.id}">
      <span>${item.icon}</span>${item.name}
      <small>${item.id === 'all' ? tools.length : tools.filter((tool) => tool.category === item.id).length}</small>
    </button>
  `).join('')
}

function renderTools() {
  const query = searchInput.value.trim().toLowerCase()
  const filtered = tools.filter((tool) => {
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory
    const searchable = `${tool.name} ${tool.desc} ${tool.people} ${tool.scene} ${categoryMap[tool.category].name}`.toLowerCase()
    return matchesCategory && searchable.includes(query)
  })

  grid.innerHTML = filtered.map((tool) => `
    <article class="tool-card">
      <div class="card-top">
        <div class="tool-logo" style="--logo-color: ${tool.color}">${tool.mark}</div>
        <div class="tool-heading">
          <div><h3>${tool.name}</h3>${tool.badge ? `<span class="badge">${tool.badge}</span>` : ''}</div>
          <span class="card-category">${categoryMap[tool.category].name}</span>
        </div>
      </div>
      <p class="tool-desc">${tool.desc}</p>
      <div class="tool-meta">
        <div><span>适合人群</span><strong>${tool.people}</strong></div>
        <div><span>使用场景</span><strong>${tool.scene}</strong></div>
      </div>
      <a class="visit-button" href="${tool.url}" target="_blank" rel="noopener noreferrer" aria-label="访问 ${tool.name}">
        访问工具
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </a>
    </article>
  `).join('')

  visibleCount.textContent = filtered.length
  emptyState.hidden = filtered.length !== 0
  grid.hidden = filtered.length === 0
}

tabs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]')
  if (!button) return
  activeCategory = button.dataset.category
  renderTabs()
  renderTools()
})

searchInput.addEventListener('input', renderTools)

document.querySelectorAll('[data-query]').forEach((button) => {
  button.addEventListener('click', () => {
    searchInput.value = button.dataset.query
    activeCategory = 'all'
    renderTabs()
    renderTools()
    document.querySelector('#tools').scrollIntoView({ behavior: 'smooth' })
  })
})

document.querySelector('#clearSearch').addEventListener('click', () => {
  searchInput.value = ''
  activeCategory = 'all'
  renderTabs()
  renderTools()
  searchInput.focus()
})

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchInput.focus()
  }
})

document.querySelector('#year').textContent = new Date().getFullYear()
renderTabs()
renderTools()
