import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { LandingPage } from './landing';
import { FeaturesPage } from './features';
import { DocsCenter } from './docs-center';
import { DocsLevel } from './docs-level';
import { DocDetail } from './doc-detail';
import { ToolingPage } from './tooling';
import { MarkdownService } from './markdown.service';
import { ExamplesCenter } from './examples-center';
import { DonationPage } from './donation';
import { DonationService } from './donation.service';
import { ContentService } from './content.service';
import { metaList, parseFrontmatter } from './markdown-meta';

function button(compiled: HTMLElement, text: string): HTMLButtonElement {
  const match = Array.from(compiled.querySelectorAll('button')).find((element) => element.textContent?.includes(text));
  if (!match) throw new Error(`Button not found: ${text}`);
  return match;
}

const contentFiles = (import.meta as ImportMeta & {
  glob(pattern: string, options: Record<string, unknown>): Record<string, string>;
}).glob('../../content/**/*.{md,json}', { query: '?raw', import: 'default', eager: true });

beforeEach(() => {
  vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
    if (String(input).includes('api.github.com/repos/vooying-lang/vyc_preview/releases')) {
      return new Response(
        JSON.stringify([
          { tag_name: '0.28', prerelease: true, draft: false, assets: [] },
          {
            tag_name: '0.27',
            prerelease: true,
            draft: false,
            assets: [
              {
                name: 'vyc-aarch64-apple-darwin',
                browser_download_url: 'https://uploads.example.test/vyc-aarch64-apple-darwin',
              },
            ],
          },
        ]),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }
    const url = new URL(String(input), 'http://localhost/');
    const marker = url.pathname.indexOf('content/');
    const rel = marker >= 0 ? url.pathname.slice(marker) : '';
    const raw = contentFiles[`../../${rel}`];
    if (raw === undefined) {
      return new Response('Not found', { status: 404 });
    }
    return new Response(raw, { status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] }).compileComponents();
  });

  it('should create the routed application shell', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the brand and navigation routes', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-name')?.textContent).toBe('vooying-lang');
    expect(compiled.querySelector('a[href="/lab"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/docs"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/donate"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/pages/license"]')).toBeTruthy();
    const routes = Array.from(compiled.querySelectorAll('.desktop-nav a')).map((link) => link.getAttribute('href'));
    expect(routes).toEqual([
      '/features',
      '/docs',
      '/examples',
      '/lab',
      '/tooling',
      '/donate',
      '/pages/about',
      '/pages/community',
      '/pages/news',
    ]);
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('should toggle and persist the color theme', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.classList.contains('theme-light')).toBe(true);
    (compiled.querySelector('.theme-toggle') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.classList.contains('theme-dark')).toBe(true);
    expect(localStorage.getItem('vy-theme')).toBe('dark');
  });
});

describe('LandingPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LandingPage], providers: [provideRouter([])] }).compileComponents();
  });

  async function render(page: string) {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.componentRef.setInput('page', page);
    await fixture.whenStable();
    return fixture;
  }

  it('should render only the home gateway', async () => {
    const fixture = await render('home');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('系统编程');
    expect(compiled.querySelector('.home-gateway')).toBeTruthy();
    expect(compiled.querySelector('.lab-shell')).toBeNull();
    expect(compiled.querySelector('.memory-console')).toBeNull();
  });

  it('should switch code examples on the lab page', async () => {
    const fixture = await render('lab');
    const compiled = fixture.nativeElement as HTMLElement;
    button(compiled, '结构化并发').click();
    fixture.detectChanges();
    expect(compiled.querySelector('.terminal-output pre')?.textContent).toContain('worker woke');
    expect(compiled.querySelector('.memory-console')).toBeNull();
  });

  it('should switch memory modes on the memory page', async () => {
    const fixture = await render('memory');
    const compiled = fixture.nativeElement as HTMLElement;
    button(compiled, 'Off').click();
    fixture.detectChanges();
    expect(compiled.querySelector('.memory-description h3')?.textContent).toContain('没有 GC');
    expect(compiled.querySelector('.lab-shell')).toBeNull();
  });

});

describe('ToolingPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ToolingPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render Markdown sections with platform matrix and one-line installer', async () => {
    const fixture = TestBed.createComponent(ToolingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(compiled.querySelector('.tp-hero h1')?.textContent).toBe('工具链');
      expect(compiled.querySelectorAll('.tp-section').length).toBe(5);
    });
    expect(compiled.querySelectorAll('.tp-chips a').length).toBe(5);
    const sections = compiled.querySelectorAll('.tp-section');
    expect(sections.length).toBe(5);
    const installText = sections[0]?.textContent ?? '';
    expect(installText).toContain('curl --proto');
    expect(installText).toContain('install.sh | sh');
    expect(installText).toContain('--version 0.27');
    expect(sections[1]?.querySelectorAll('.markdown-table tbody tr').length).toBe(5);
    expect(sections[1]?.textContent).toContain('aarch64-unknown-linux-gnu');
    expect(compiled.querySelectorAll('.tp-copy').length).toBe(
      compiled.querySelectorAll('.tp-section pre').length,
    );

    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(compiled.querySelectorAll('.tp-ver-bar select option').length).toBe(2);
    });
    const firstLink = compiled.querySelectorAll<HTMLAnchorElement>(
      '.markdown-table tbody tr',
    )[0]?.querySelector<HTMLAnchorElement>('.tp-dl-btn');
    expect(firstLink?.getAttribute('href')).toContain('/releases/download/0.28/vyc-x86_64-unknown-linux-gnu');

    const select = compiled.querySelector<HTMLSelectElement>('.tp-ver-bar select')!;
    select.value = '0.27';
    select.dispatchEvent(new Event('change'));
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(firstLink?.classList.contains('disabled')).toBe(true);
    });
    const macArmLink = compiled.querySelectorAll<HTMLAnchorElement>(
      '.markdown-table tbody tr',
    )[2]?.querySelector<HTMLAnchorElement>('.tp-dl-btn');
    expect(macArmLink?.getAttribute('href')).toBe(
      'https://uploads.example.test/vyc-aarch64-apple-darwin',
    );
  });
});

describe('FeaturesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FeaturesPage], providers: [provideRouter([])] }).compileComponents();
  });

  async function renderFeatures() {
    const fixture = TestBed.createComponent(FeaturesPage);
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  it('should present pillars, six spotlights, all 21 domains and 16 advantages', async () => {
    const fixture = await renderFeatures();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.fp-pillar').length).toBe(5);
    expect(compiled.querySelectorAll('.fp-spotlight-tabs [role="tab"]').length).toBe(6);
    expect(compiled.querySelectorAll('.fp-domain-card').length).toBe(21);
    expect(compiled.querySelectorAll('.fp-adv-card').length).toBe(16);
    expect(compiled.querySelector('a[href="/docs/advanced/syntax-style"]')).toBeTruthy();
    expect(compiled.textContent).not.toContain('Polonius');
  });

  it('should switch spotlight tabs and filter or expand feature domains', async () => {
    const fixture = await renderFeatures();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelectorAll<HTMLButtonElement>('.fp-spotlight-tabs [role="tab"]')[2].click();
    fixture.detectChanges();
    expect(compiled.querySelector('.fp-spotlight-detail h3')?.textContent).toContain('行为、使用、性能与错误');

    button(compiled, '契约与验证').click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.fp-domain-card').length).toBe(3);

    const input = compiled.querySelector('input[type="search"]') as HTMLInputElement;
    input.value = 'exactly_once';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.fp-domain-card').length).toBe(1);
    expect(compiled.querySelector('.fp-domain-card h3')?.textContent).toContain('契约体系');

    button(compiled, '展开全部 4 项').click();
    fixture.detectChanges();
    expect(compiled.querySelector('.fp-domain-card.expanded .fp-code-window')).toBeTruthy();
    expect(compiled.querySelector('.fp-domain-card.expanded')?.textContent).toContain('重入核算');
  });
});

describe('DocsCenter', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocsCenter, DocsLevel, DocDetail],
      providers: [provideRouter([
        { path: 'docs', component: DocsCenter },
        { path: 'docs/:level', pathMatch: 'full', redirectTo: (params) => inject(ContentService).firstDocUrl(String(params.params['level'])) },
        { path: 'docs/:level/:id', component: DocDetail },
      ])],
    }).compileComponents();
  });

  it('should present three independent learning paths', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/docs', DocsCenter);
    await TestBed.inject(ContentService).loaded;
    await harness.fixture.whenStable();
    const compiled = harness.fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => {
      harness.fixture.detectChanges();
      expect(compiled.querySelectorAll('.docs-level-grid > .docs-level-card').length).toBe(3);
    });
    expect(compiled.querySelectorAll('.doc-article').length).toBe(0);
    const beginnerFirst = metaList(parseFrontmatter(contentFiles['../../content/i18n/zh-cn/docs/beginner/_index.md']).meta, 'docs')?.[0] ?? 'language';
    expect(compiled.querySelector(`.docs-level-card[href="/docs/beginner/${beginnerFirst}"]`)).toBeTruthy();
    expect(compiled.querySelector('.docs-level-card[href="/docs/intermediate/language"]')).toBeTruthy();
    expect(compiled.querySelector('.docs-level-card[href="/docs/advanced/language"]')).toBeTruthy();
    expect(compiled.querySelectorAll('.docs-level-card-poem').length).toBe(3);
    expect(compiled.querySelectorAll('.docs-resource-card').length).toBe(8);
    const manualRoutes = Array.from(compiled.querySelectorAll('.docs-resource-card')).map((link) => link.getAttribute('href'));
    expect(manualRoutes).toEqual([
      '/docs/standard-library/containers',
      '/docs/version-guide/attributes',
      '/docs/vy-manual/commands',
      '/docs/language-manual/first-program',
      '/docs/vyc-manual/commands',
      '/docs/error-index/check',
      '/docs/cli-manual/commands',
      '/docs/embedded-manual/crabi',
    ]);
  });

  it('should open the first configured beginner guide and list docs from _index.md', async () => {
    const indexRaw = contentFiles['../../content/i18n/zh-cn/docs/beginner/_index.md'];
    const docIds = metaList(parseFrontmatter(indexRaw).meta, 'docs') ?? [];
    const firstId = docIds[0] ?? 'language';
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/docs/beginner', DocDetail);
    const compiled = harness.fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => {
      harness.fixture.detectChanges();
      const h1 = compiled.querySelector('h1')?.textContent?.trim() ?? '';
      expect(h1.length).toBeGreaterThan(0);
      expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(docIds.length);
    });
    const activeTitle = Array.from(compiled.querySelector('.doc-sidebar a.active')?.childNodes ?? [])
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent ?? '')
      .join('')
      .trim();
    expect(compiled.querySelector('h1')?.textContent).toBe(activeTitle);
    expect(compiled.querySelectorAll('.doc-article').length).toBe(1);
    expect(compiled.querySelector('.doc-sidebar a.active')?.getAttribute('href')).toBe(`/docs/beginner/${firstId}`);
    for (const docId of docIds) {
      expect(compiled.querySelector(`.doc-sidebar a[href="/docs/beginner/${docId}"]`)).toBeTruthy();
    }
    expect(compiled.querySelectorAll('.docs-guide-card').length).toBe(0);
  });

  it('should load shared topics from independent nested routes', async () => {
    const harness = await RouterTestingHarness.create();
    const content = TestBed.inject(ContentService);
    await content.loaded;
    await harness.navigateByUrl('/docs/intermediate/language', DocDetail);
    const compiled = harness.fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => {
      harness.fixture.detectChanges();
      expect(compiled.querySelectorAll('.doc-article').length).toBe(1);
    });
    expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(7);
    expect(compiled.textContent).toContain('类型系统、模式匹配与可调用值');
    expect(compiled.textContent).not.toContain('第一个程序、表达式与基础类型');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/intermediate/memory"]')).toBeTruthy();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/intermediate/standard-library"]')).toBeNull();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/beginner/memory"]')).toBeNull();

    await harness.navigateByUrl('/docs/advanced/language', DocDetail);
    await vi.waitFor(() => {
      harness.fixture.detectChanges();
      expect(compiled.querySelector('h1')?.textContent).toBe('语言指南');
      expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(5);
      expect(compiled.textContent).toContain('语义规则、类型边界与执行能力');
    });
    expect(compiled.textContent).toContain('语义规则、类型边界与执行能力');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/advanced/syntax-style"]')).toBeTruthy();
    expect(compiled.querySelector('.guide-pagination a')).toBeTruthy();
  });

  it('should open the first document directly for every manual route', async () => {
    const harness = await RouterTestingHarness.create();
    const content = TestBed.inject(ContentService);
    await content.loaded;
    const manuals = [
      ['standard-library', '标准库', '常用容器', '参考手册', 6, 'containers'],
      ['version-guide', '版本指南', '封闭的属性空间', '参考手册', 5, 'attributes'],
      ['vy-manual', 'VY 手册', '当前命令速查', '参考手册', 4, 'commands'],
      ['language-manual', '语言手册', '第一个程序', '参考手册', 5, 'first-program'],
      ['vyc-manual', 'VYC 手册', '当前命令速查', '参考手册', 3, 'commands'],
      ['error-index', '编译错误索引表', '运行静态检查', '参考手册', 6, 'check'],
      ['cli-manual', '命令行手册', '当前命令速查', '应用指南', 6, 'commands'],
      ['embedded-manual', '嵌入式手册', 'crABI', '应用指南', 6, 'crabi'],
    ] as const;
    for (const [id, title, firstTitle, category, count, firstDocument] of manuals) {
      await harness.navigateByUrl(`/docs/${id}`, DocDetail);
      const compiled = harness.fixture.nativeElement as HTMLElement;
      await vi.waitFor(() => {
        harness.fixture.detectChanges();
        expect(compiled.querySelector('h1')?.textContent).toBe(firstTitle);
      });
      expect(compiled.querySelector('.doc-breadcrumb')?.textContent).toContain(`文档中心/${title}/${firstTitle}`);
      expect(compiled.querySelector('.sidebar-title')?.textContent).toBe(`${title}目录`);
      expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(count);
      expect(compiled.querySelector('.doc-sidebar a.active')?.getAttribute('href')).toBe(`/docs/${id}/${firstDocument}`);
      expect(compiled.querySelector('.article-label')?.textContent).toContain(category);
      expect(compiled.querySelector('.doc-article')).toBeTruthy();
      expect(compiled.querySelector('.docs-guide-card')).toBeNull();
    }
  });

  it('should load manual documents below their directory route', async () => {
    const harness = await RouterTestingHarness.create();
    const content = TestBed.inject(ContentService);
    await content.loaded;
    const loadMarkdown = vi.spyOn(content, 'loadMarkdown');
    await harness.navigateByUrl('/docs/standard-library/containers', DocDetail);
    const compiled = harness.fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => {
      harness.fixture.detectChanges();
      expect(compiled.querySelector('h1')?.textContent).toBe('常用容器');
    });
    expect(compiled.querySelector('.doc-breadcrumb')?.textContent).toContain('文档中心/标准库/常用容器');
    expect(compiled.querySelector('.sidebar-title')?.textContent).toBe('标准库目录');
    expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(6);
    expect(compiled.querySelector('.doc-sidebar a.active')?.getAttribute('href')).toBe('/docs/standard-library/containers');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/standard-library/vec"]')).toBeTruthy();
    expect(compiled.querySelector('.markdown-body')?.textContent).toContain('标准库提供常用容器');
    expect(loadMarkdown).toHaveBeenCalledWith('content/docs/standard-library/containers.md');
    expect(compiled.querySelector('.article-label')?.textContent).toContain('参考手册');
    expect(compiled.querySelector('.guide-pagination .next')?.textContent).toContain('使用 Vec');
    expect(compiled.querySelector('.article-footer a')?.getAttribute('href')).toBe('/docs');
  });

  it('should render titles and metadata edited directly in Markdown frontmatter and H1', async () => {
    const baseFetch = globalThis.fetch;
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes('docs/beginner/language.md')) {
        return new Response('---\nsubtitle: 修改后的副标题\nlabel: CUSTOM GUIDE\n---\n\n# 修改后的语言标题\n\n修改后的正文内容。\n', { status: 200 });
      }
      return baseFetch(input, init);
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/docs/beginner/language', DocDetail);
    await harness.fixture.whenStable();
    const compiled = harness.fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => {
      harness.fixture.detectChanges();
      expect(compiled.querySelector('h1')?.textContent).toBe('修改后的语言标题');
    });
    expect(compiled.querySelector('.article-header p')?.textContent).toBe('修改后的副标题');
    expect(compiled.querySelector('.article-label i')?.textContent).toBe('CUSTOM GUIDE');
    expect(compiled.querySelector('.doc-sidebar a.active')?.textContent).toContain('修改后的语言标题');
    expect(compiled.querySelector('.doc-breadcrumb')?.textContent).toContain('修改后的语言标题');
    expect(compiled.querySelector('.markdown-body')?.textContent).toContain('修改后的正文内容。');
    expect(compiled.querySelector('.markdown-body')?.textContent).not.toContain('subtitle:');
  });
});

describe('DonationPage', () => {
  beforeEach(async () => {
    const year = new Date().getFullYear();
    const donations = {
      list: async () => [
        { donorId: 'a', name: '甲', amount: 100, date: `${year}-02-01` },
        { donorId: 'a', name: '甲', amount: 100, date: `${year - 1}-02-01` },
        { donorId: 'b', name: '乙', amount: 300, date: `${year - 1}-03-01` },
        { donorId: 'c', name: '丙', amount: 150, date: `${year}-04-01` },
        { donorId: 'd', name: '丁', amount: 50, date: `${year}-05-01` },
      ],
    };
    await TestBed.configureTestingModule({
      imports: [DonationPage],
      providers: [provideRouter([]), { provide: DonationService, useValue: donations }],
    }).compileComponents();
  });

  it('should rank supporters by total and current-year amounts', async () => {
    const fixture = TestBed.createComponent(DonationPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.podium-card.rank-1 h3')?.textContent).toBe('乙');
    expect(compiled.querySelectorAll('.donor-row').length).toBe(1);
    button(compiled, `${new Date().getFullYear()} 年度榜`).click();
    fixture.detectChanges();
    expect(compiled.querySelector('.podium-card.rank-1 h3')?.textContent).toBe('丙');
    expect(Array.from(compiled.querySelectorAll('.podium-card h3')).map((element) => element.textContent)).not.toContain('乙');
    expect(compiled.querySelectorAll('.donor-row').length).toBe(0);
  });
});

describe('ExamplesCenter', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ExamplesCenter], providers: [provideRouter([])] }).compileComponents();
  });

  it('should filter examples by category and code search', async () => {
    const fixture = TestBed.createComponent(ExamplesCenter);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.example-card').length).toBe(5);
    button(compiled, '并发编程').click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.example-card').length).toBe(2);
    const input = compiled.querySelector('input[type="search"]') as HTMLInputElement;
    input.value = 'pfor';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.example-card').length).toBe(1);
    expect(compiled.querySelector('.example-card h2')?.textContent).toContain('数据并行');
  });
});

describe('ContentService', () => {
  it('should prefix content requests with the deployment base href', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({}),
      text: async () => '# 语言指南',
    } as Response);
    TestBed.configureTestingModule({ providers: [{ provide: DOCUMENT, useValue: { baseURI: 'https://example.com/www/' } }] });
    const content = TestBed.inject(ContentService);
    await content.loaded;
    await content.loadMarkdown('content/docs/beginner/language.md');

    expect(fetchMock).toHaveBeenCalledWith('https://example.com/www/content/i18n/zh-cn/site-content.json', { cache: 'no-store' });
    expect(fetchMock).toHaveBeenCalledWith('https://example.com/www/content/i18n/zh-cn/docs/beginner/language.md', { cache: 'no-store' });
  });
});

describe('MarkdownService', () => {
  it('should render Markdown and sanitize raw HTML', () => {
    const service = TestBed.inject(MarkdownService);
    const html = service.render('## 标题\n\n- **项目**\n\n| 命令 | 用途 |\n|:--|:--|\n| `vyc run` | 运行脚本 |\n\n```vy\nfn main() {}\n```\n\n<script>alert(1)</script>').toString();
    expect(html).toContain('<h2');
    expect(html).toContain('<strong>项目</strong>');
    expect(html).toContain('<span class="tok-keyword">fn</span> <span class="tok-fn">main</span>()');
    expect(html).toContain('data-language="VY"');
    expect(html).toContain('<table>');
    expect(html).toContain('<code>vyc run</code>');
    expect(html).not.toContain('<script>');
  });

  it('should highlight code blocks and keep TOC ids and plain text aligned with body headings', () => {
    const service = TestBed.inject(MarkdownService);
    const markdown = '## 第一个程序\n\n```vy\nfn main() {\n    // 注释 <tag>\n    println("Hi");\n}\n```\n\n#### 四级标题\n\n## 使用 `vyc` **编译**\n\n```bash\n# 安装\nvyc run hello.vy\n```';
    const safeHtml = service.render(markdown);
    const html = (safeHtml as unknown as { changingThisBreaksApplicationSecurity: string }).changingThisBreaksApplicationSecurity;
    const headings = service.headings(markdown);
    const container = document.createElement('div');
    container.innerHTML = html;
    const domHeadings = Array.from(container.querySelectorAll('h1,h2,h3,h4'));
    expect(headings.map((item) => item.id)).toEqual(domHeadings.map((el) => el.id));
    expect(headings.map((item) => item.text)).toEqual(domHeadings.map((el) => el.textContent));
    expect(headings[2]?.text).toBe('使用 vyc 编译');
    expect(html).toContain('class="tok-comment"');
    expect(html).toContain('tok-string');
    expect(html).toContain('&lt;tag&gt;');
    expect(html).not.toContain('<tag>');
    expect(html).toContain('data-language="BASH"');
  });

  it('should render safe images with captions and reject unsafe image URLs', () => {
    const service = TestBed.inject(MarkdownService);
    const html = service.render('![打开终端示意](/images/docs/installation/open-terminal.png)\n\n内联 ![图标](https://example.com/icon.png)\n\n![危险图](javascript:alert(1))').toString();
    expect(html).toContain('<figure class="markdown-figure"><img src="/images/docs/installation/open-terminal.png" alt="打开终端示意" loading="lazy"><figcaption>打开终端示意</figcaption></figure>');
    expect(html).toContain('<img src="https://example.com/icon.png" alt="图标">');
    expect(html).not.toContain('<a href="https://example.com/icon.png"');
    expect(html).not.toContain('src="javascript:');
  });
});
