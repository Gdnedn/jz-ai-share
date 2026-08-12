<script setup>
import { ref } from 'vue'
import { codexBar, contentRecommendations, dataTools, featuredTools, skills } from './data/shareData'

const navItems = [
  { label: '模型对比', href: '#compare' },
  { label: '网站', href: '#websites' },
  { label: '工具', href: '#tools' },
  { label: 'Skills', href: '#skills' },
  { label: '内容推荐', href: '#content' },
]

const quickLinks = [
  { need: '选模型', name: 'Artificial Analysis', note: '性能、速度与成本', href: '#artificial-analysis' },
  { need: '看口碑', name: 'Arena Coding', note: '用户投票偏好', href: '#arena' },
  { need: '比价格', name: 'App Store Price', note: 'ChatGPT 各区价格', href: '#app-store-price' },
  { need: '看额度', name: 'CodexBar', note: '用量与重置时间', href: '#tools' },
]

const externalLabel = '（在新标签页打开）'
const curatedCount = featuredTools.length + dataTools.length + skills.length + contentRecommendations.length + 1
const previewDialog = ref(null)
const previewImage = ref({ src: '', alt: '', width: 1, height: 1 })

function openPreview(src, alt, width, height) {
  previewImage.value = { src, alt, width, height }
  previewDialog.value?.showModal()
}

function closePreview() {
  previewDialog.value?.close()
}

function closeOnBackdrop(event) {
  if (event.target === previewDialog.value) closePreview()
}
</script>

<template>
  <a class="skip-link" href="#main-content">跳到主要内容</a>

  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="#top" aria-label="AI Share 首页">
        <span class="brand-mark" aria-hidden="true">A</span>
        <span>AI Share</span>
      </a>

      <nav class="primary-nav" aria-label="页面导航">
        <a v-for="item in navItems" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>

      <span class="header-count">{{ curatedCount }} 项精选</span>
    </div>
  </header>

  <main id="main-content">
    <section id="top" class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">AI 工具清单 · {{ curatedCount }} 项</p>
        <h1 id="hero-title">饺子铺的AI工具箱</h1>
        <p class="hero-intro">
          这里只分享经过长期使用、最终留在我工作流里的工具、网站和 Skill。
        </p>
      </div>

      <nav class="quick-grid" aria-label="按用途快速选择">
        <a v-for="item in quickLinks" :key="item.name" :href="item.href" class="quick-card">
          <span>{{ item.need }}</span>
          <strong>{{ item.name }}</strong>
          <small>{{ item.note }}</small>
          <span class="quick-arrow" aria-hidden="true">↓</span>
        </a>
      </nav>
    </section>

    <section id="compare" class="section compare-section" aria-labelledby="compare-title">
      <div class="shell">
        <header class="section-heading split-heading">
          <div>
            <p class="eyebrow">模型排行榜</p>
            <h2 id="compare-title">Artificial Analysis 看指标，Arena 看用户偏好。</h2>
          </div>
          <p>前者适合量化选型和控制成本，后者适合判断编程回答的实际体验。</p>
        </header>

        <div class="featured-grid">
          <article
            v-for="tool in featuredTools"
            :id="tool.id"
            :key="tool.id"
            class="featured-card"
            :class="`featured-card-${tool.tone}`"
          >
            <div class="card-meta">
              <span>{{ tool.index }}</span>
              <span>{{ tool.label }}</span>
            </div>
            <h3>{{ tool.name }}</h3>
            <p class="card-summary">{{ tool.summary }}</p>
            <p class="best-for"><span>适合：</span>{{ tool.bestFor }}</p>
            <figure class="featured-image">
              <button
                class="image-preview-button"
                type="button"
                :aria-label="`放大查看：${tool.imageAlt}`"
                @click="openPreview(tool.image, tool.imageAlt, tool.imageWidth, tool.imageHeight)"
              >
                <img
                  :src="tool.image"
                  :alt="tool.imageAlt"
                  :width="tool.imageWidth"
                  :height="tool.imageHeight"
                  loading="lazy"
                />
              </button>
            </figure>
            <a class="text-link" :href="tool.url" target="_blank" rel="noopener noreferrer">
              打开原站 <span aria-hidden="true">↗</span>
              <span class="sr-only">{{ externalLabel }}</span>
            </a>
          </article>
        </div>

        <div class="comparison-table-wrap" tabindex="0" aria-label="两种排行榜的横向对比，可横向滚动">
          <table class="comparison-table">
            <caption>两种排行榜的核心区别</caption>
            <thead>
              <tr>
                <th scope="col">对比</th>
                <th scope="col">Artificial Analysis</th>
                <th scope="col">Arena Coding</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">依据</th>
                <td>独立评测、速度、价格、任务成本</td>
                <td>社区对模型回答的对比投票</td>
              </tr>
              <tr>
                <th scope="row">用途</th>
                <td>选 API、估预算、比服务商</td>
                <td>看口碑、比编程体验、找热门模型</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="compare-conclusion">
          <strong>实用组合：</strong>先用 Arena 筛选体验较好的模型，再用 Artificial Analysis 核对成本和速度。
        </p>
      </div>
    </section>

    <section id="websites" class="section shell" aria-labelledby="websites-title">
      <header class="section-heading inline-heading">
        <div>
          <p class="eyebrow">网站与数据</p>
          <h2 id="websites-title">另外 2 个实用数据站</h2>
        </div>
        <p>查订阅价格，或看模型在真实任务中的表现。</p>
      </header>

      <div class="website-grid">
        <article v-for="tool in dataTools" :id="tool.id" :key="tool.id" class="website-card">
          <figure class="website-image">
            <button
              class="image-preview-button"
              type="button"
              :aria-label="`放大查看：${tool.imageAlt}`"
              @click="openPreview(tool.image, tool.imageAlt, tool.imageWidth, tool.imageHeight)"
            >
              <img
                :src="tool.image"
                :alt="tool.imageAlt"
                :width="tool.imageWidth"
                :height="tool.imageHeight"
                loading="lazy"
              />
            </button>
          </figure>
          <div class="website-content">
            <p class="card-kicker">{{ tool.eyebrow }}</p>
            <h3>{{ tool.name }}</h3>
            <p>{{ tool.summary }}</p>
            <p class="website-note">{{ tool.note }}</p>
            <a class="text-link" :href="tool.url" target="_blank" rel="noopener noreferrer">
              访问网站 <span aria-hidden="true">↗</span>
              <span class="sr-only">{{ externalLabel }}</span>
            </a>
          </div>
        </article>
      </div>
    </section>

    <section id="tools" class="section tool-section" aria-labelledby="tools-title">
      <div class="shell tool-layout">
        <div class="tool-copy">
          <p class="eyebrow">桌面工具</p>
          <h2 id="tools-title">{{ codexBar.name }}</h2>
          <p class="tool-lead">{{ codexBar.summary }}</p>
          <p class="tool-detail">{{ codexBar.detail }}</p>
          <ul class="feature-list" aria-label="CodexBar 主要用途">
            <li>剩余额度与重置时间</li>
            <li>费用与 Token 用量</li>
            <li>多个 AI 服务集中查看</li>
          </ul>
          <a class="button button-light" :href="codexBar.url" target="_blank" rel="noopener noreferrer">
            查看仓库 <span aria-hidden="true">↗</span>
            <span class="sr-only">{{ externalLabel }}</span>
          </a>
        </div>

        <div class="tool-gallery">
          <figure class="tool-shot">
            <button
              class="image-preview-button"
              type="button"
              :aria-label="`放大查看：${codexBar.officialAlt}`"
              @click="openPreview(codexBar.officialImage, codexBar.officialAlt, codexBar.officialWidth, codexBar.officialHeight)"
            >
              <img
                :src="codexBar.officialImage"
                :alt="codexBar.officialAlt"
                :width="codexBar.officialWidth"
                :height="codexBar.officialHeight"
                loading="lazy"
              />
            </button>
            <figcaption>官方界面</figcaption>
          </figure>
          <figure class="tool-shot">
            <button
              class="image-preview-button"
              type="button"
              :aria-label="`放大查看：${codexBar.usageAlt}`"
              @click="openPreview(codexBar.usageImage, codexBar.usageAlt, codexBar.usageWidth, codexBar.usageHeight)"
            >
              <img
                :src="codexBar.usageImage"
                :alt="codexBar.usageAlt"
                :width="codexBar.usageWidth"
                :height="codexBar.usageHeight"
                loading="lazy"
              />
            </button>
            <figcaption>可自定义配置</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="skills" class="section skills-section shell" aria-labelledby="skills-title">
      <header class="section-heading inline-heading">
        <div>
          <p class="eyebrow">AI Skills</p>
          <h2 id="skills-title">3 个约束 AI 工作方式的 Skill</h2>
        </div>
        <p>分别用于问清需求、减少过度开发、压缩冗长输出。</p>
      </header>

      <div class="skills-grid">
        <article v-for="skill in skills" :key="skill.name" class="skill-card">
          <div class="skill-topline">
            <span>{{ skill.index }}</span>
            <a
              :href="skill.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`查看 ${skill.name} 源项目${externalLabel}`"
            >
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <h3>{{ skill.name }}</h3>
          <p class="skill-tagline">{{ skill.tagline }}</p>
          <p>{{ skill.description }}</p>
          <p class="skill-best"><span>适合：</span>{{ skill.bestFor }}</p>
        </article>
      </div>
    </section>

    <section id="content" class="section content-section" aria-labelledby="content-title">
      <div class="shell">
        <header class="section-heading inline-heading">
          <div>
            <p class="eyebrow">内容推荐</p>
            <h2 id="content-title">读一篇实践，关注一位资讯博主。</h2>
          </div>
          <p>前者优化 Codex 子代理协作，后者持续日更分享 AI 资讯。</p>
        </header>

        <div class="recommendation-grid">
          <article
            v-for="recommendation in contentRecommendations"
            :id="recommendation.id"
            :key="recommendation.id"
            class="recommendation-card"
          >
            <figure class="recommendation-image">
              <button
                class="image-preview-button"
                type="button"
                :aria-label="`放大查看：${recommendation.imageAlt}`"
                @click="openPreview(
                  recommendation.image,
                  recommendation.imageAlt,
                  recommendation.imageWidth,
                  recommendation.imageHeight,
                )"
              >
                <img
                  :src="recommendation.image"
                  :alt="recommendation.imageAlt"
                  :width="recommendation.imageWidth"
                  :height="recommendation.imageHeight"
                  loading="lazy"
                />
              </button>
            </figure>
            <div class="recommendation-content">
              <div class="recommendation-meta">
                <span>{{ recommendation.type }}</span>
                <span>{{ recommendation.meta }}</span>
              </div>
              <h3>{{ recommendation.name }}</h3>
              <p>{{ recommendation.summary }}</p>
              <a
                class="text-link"
                :href="recommendation.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ recommendation.linkLabel }} <span aria-hidden="true">↗</span>
                <span class="sr-only">{{ externalLabel }}</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <p><strong>AI Share</strong> · 实用 AI 工具清单</p>
      <a href="#top">回到顶部 <span aria-hidden="true">↑</span></a>
    </div>
  </footer>

  <dialog ref="previewDialog" class="image-dialog" aria-label="图片预览" @click="closeOnBackdrop">
    <button class="dialog-close" type="button" aria-label="关闭图片预览" @click="closePreview">
      关闭
    </button>
    <img
      :src="previewImage.src"
      :alt="previewImage.alt"
      :width="previewImage.width"
      :height="previewImage.height"
    />
    <p>{{ previewImage.alt }}</p>
  </dialog>
</template>
