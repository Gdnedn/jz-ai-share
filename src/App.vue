<script setup>
import {
  codexBar,
  dataTools,
  featuredTools,
  skills,
  visualReference,
} from './data/shareData'

const navItems = [
  { label: '重点对比', href: '#compare' },
  { label: '网站与数据', href: '#websites' },
  { label: '工具', href: '#tools' },
  { label: 'AI Skills', href: '#skills' },
]

const externalLabel = '（在新标签页打开）'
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
        <a v-for="item in navItems" :key="item.href" :href="item.href">
          {{ item.label }}
        </a>
      </nav>

      <a class="header-source" href="https://github.com/" target="_blank" rel="noopener noreferrer">
        GitHub
        <span aria-hidden="true">↗</span>
        <span class="sr-only">{{ externalLabel }}</span>
      </a>
    </div>
  </header>

  <main id="main-content">
    <section id="top" class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span>个人精选</span> / 2026</p>
        <h1 id="hero-title">把好用的 AI 工具，讲清楚。</h1>
        <p class="hero-intro">
          不堆链接，不追热点。用一句话、真实截图和明确的适用场景，帮你快速判断一个工具是否值得打开。
        </p>
        <div class="hero-actions">
          <a class="button button-dark" href="#compare">
            浏览精选
            <span aria-hidden="true">↓</span>
          </a>
          <p><strong>8</strong> 个认真使用过的发现</p>
        </div>
      </div>

      <figure class="hero-visual">
        <img
          :src="visualReference"
          alt="Artificial Analysis 首页中的模型智能、速度与成本指标"
          width="1905"
          height="927"
          fetchpriority="high"
        />
        <figcaption>
          <span>从数据到体验</span>
          <span>找到适合你的 AI 工具</span>
        </figcaption>
      </figure>
    </section>

    <section id="compare" class="section compare-section" aria-labelledby="compare-title">
      <div class="shell">
        <header class="section-heading split-heading">
          <div>
            <p class="eyebrow">重点对比 / 先看这里</p>
            <h2 id="compare-title">同样是排行榜，回答的问题不同。</h2>
          </div>
          <p>
            一个帮助你量化选型，一个呈现真实用户偏好。先分清它们的依据，排行榜才真正有用。
          </p>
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
            <p class="card-detail">{{ tool.detail }}</p>
            <p class="best-for"><span>适合</span>{{ tool.bestFor }}</p>

            <figure class="featured-image">
              <img
                :src="tool.image"
                :alt="tool.imageAlt"
                :width="tool.imageWidth"
                :height="tool.imageHeight"
                loading="lazy"
              />
            </figure>

            <a class="text-link" :href="tool.url" target="_blank" rel="noopener noreferrer">
              打开 {{ tool.name }}
              <span aria-hidden="true">↗</span>
              <span class="sr-only">{{ externalLabel }}</span>
            </a>
          </article>
        </div>

        <div class="comparison-table-wrap" tabindex="0" aria-label="两种排行榜的横向对比，可横向滚动">
          <table class="comparison-table">
            <caption>Artificial Analysis 与 Arena 的核心区别</caption>
            <thead>
              <tr>
                <th scope="col">对比维度</th>
                <th scope="col">Artificial Analysis</th>
                <th scope="col">Arena · Coding</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">核心问题</th>
                <td>能力、速度和成本是否适合我的任务？</td>
                <td>实际用户更喜欢哪个编程回答？</td>
              </tr>
              <tr>
                <th scope="row">主要依据</th>
                <td>独立评测、性能指标、价格与任务成本</td>
                <td>社区对模型回答的对比投票</td>
              </tr>
              <tr>
                <th scope="row">更适合</th>
                <td>量化选型、预算估算、服务商比较</td>
                <td>观察口碑、比较体验、发现热门模型</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="compare-conclusion">
          <strong>推荐用法：</strong>先用 Arena 找到回答体验较好的候选模型，再用 Artificial Analysis 判断它的速度和成本是否适合长期使用。
        </p>
      </div>
    </section>

    <section id="websites" class="section shell" aria-labelledby="websites-title">
      <header class="section-heading compact-heading">
        <p class="eyebrow">网站与数据 / 另外 2 个</p>
        <h2 id="websites-title">把分散的信息，变成可判断的答案。</h2>
      </header>

      <div class="editorial-list">
        <article v-for="(tool, index) in dataTools" :id="tool.id" :key="tool.id" class="editorial-card">
          <div class="editorial-number" aria-hidden="true">0{{ index + 3 }}</div>
          <div class="editorial-content">
            <p class="card-kicker">{{ tool.eyebrow }}</p>
            <h3>{{ tool.name }}</h3>
            <p class="card-summary">{{ tool.summary }}</p>
            <p class="editorial-note">{{ tool.note }}</p>
            <a class="text-link" :href="tool.url" target="_blank" rel="noopener noreferrer">
              访问网站
              <span aria-hidden="true">↗</span>
              <span class="sr-only">{{ externalLabel }}</span>
            </a>
          </div>
          <figure class="editorial-image">
            <img
              :src="tool.image"
              :alt="tool.imageAlt"
              :width="tool.imageWidth"
              :height="tool.imageHeight"
              loading="lazy"
            />
          </figure>
        </article>
      </div>
    </section>

    <section id="tools" class="section tool-section" aria-labelledby="tools-title">
      <div class="shell tool-layout">
        <div class="tool-copy">
          <p class="eyebrow">桌面工具 / 菜单栏</p>
          <h2 id="tools-title">{{ codexBar.name }}</h2>
          <p class="tool-lead">{{ codexBar.summary }}</p>
          <p class="tool-detail">{{ codexBar.detail }}</p>
          <ul class="feature-list" aria-label="CodexBar 主要用途">
            <li>剩余额度与重置时间</li>
            <li>近期费用与 Token 用量</li>
            <li>多个 AI 服务集中查看</li>
          </ul>
          <a class="button button-light" :href="codexBar.url" target="_blank" rel="noopener noreferrer">
            查看 GitHub 仓库
            <span aria-hidden="true">↗</span>
            <span class="sr-only">{{ externalLabel }}</span>
          </a>
        </div>

        <div class="tool-gallery">
          <figure class="tool-shot tool-shot-primary">
            <img
              :src="codexBar.officialImage"
              :alt="codexBar.officialAlt"
              :width="codexBar.officialWidth"
              :height="codexBar.officialHeight"
              loading="lazy"
            />
            <figcaption>官方界面</figcaption>
          </figure>
          <figure class="tool-shot tool-shot-secondary">
            <img
              :src="codexBar.usageImage"
              :alt="codexBar.usageAlt"
              :width="codexBar.usageWidth"
              :height="codexBar.usageHeight"
              loading="lazy"
            />
            <figcaption>实际使用</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="skills" class="section skills-section shell" aria-labelledby="skills-title">
      <header class="section-heading split-heading">
        <div>
          <p class="eyebrow">AI Skills / 工作方式</p>
          <h2 id="skills-title">不是更多能力，而是更好的约束。</h2>
        </div>
        <p>3 个轻量 Skill，分别解决“没想清楚”“写太多”和“说太多”。</p>
      </header>

      <div class="skills-list">
        <article v-for="skill in skills" :key="skill.name" class="skill-card">
          <div class="skill-index">{{ skill.index }}</div>
          <div class="skill-content">
            <h3>{{ skill.name }}</h3>
            <p class="skill-tagline">{{ skill.tagline }}</p>
            <p>{{ skill.description }}</p>
            <p class="skill-best"><span>适合：</span>{{ skill.bestFor }}</p>
          </div>
          <a
            class="skill-link"
            :href="skill.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`查看 ${skill.name} 源项目${externalLabel}`"
          >
            <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <div>
        <p class="footer-brand">AI Share</p>
        <p>少一点链接堆砌，多一点真实判断。</p>
      </div>
      <div class="footer-meta">
        <p>内容与截图更新于 2026 年 8 月</p>
        <a href="#top">回到顶部 <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
</template>
