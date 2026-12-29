import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { LandingPage } from './landing';
import { FeaturesPage } from './features';
import { DocsCenter } from './docs-center';
import { DocsLevel } from './docs-level';
import { DocDetail } from './doc-detail';
import { MarkdownService } from './markdown.service';
import { ExamplesCenter } from './examples-center';
import { DonationPage } from './donation';
import { DonationService } from './donation.service';
import { ContentService } from './content.service';

function button(compiled: HTMLElement, text: string): HTMLButtonElement {
  const match = Array.from(compiled.querySelectorAll('button')).find((element) => element.textContent?.includes(text));
  if (!match) throw new Error(`Button not found: ${text}`);
  return match;
}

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

  it('should switch tools and expand FAQs on the tooling page', async () => {
    const fixture = await render('tooling');
    const compiled = fixture.nativeElement as HTMLElement;
    button(compiled, 'vy build').click();
    fixture.detectChanges();
    expect(compiled.querySelector('.tool-command-line')?.textContent).toContain('vy build -R');
    button(compiled, 'vylang 是否依赖外部编译后端').click();
    fixture.detectChanges();
    expect(compiled.querySelector('.faq-item.open')?.textContent).toContain('不依赖');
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
        { path: 'docs/beginner', redirectTo: 'docs/beginner/language' },
        { path: 'docs/intermediate', redirectTo: 'docs/intermediate/language' },
        { path: 'docs/advanced', redirectTo: 'docs/advanced/language' },
        { path: 'docs/standard-library', redirectTo: 'docs/standard-library/containers' },
        { path: 'docs/version-guide', redirectTo: 'docs/version-guide/attributes' },
        { path: 'docs/vy-manual', redirectTo: 'docs/vy-manual/commands' },
        { path: 'docs/language-manual', redirectTo: 'docs/language-manual/first-program' },
        { path: 'docs/vyc-manual', redirectTo: 'docs/vyc-manual/commands' },
        { path: 'docs/error-index', redirectTo: 'docs/error-index/check' },
        { path: 'docs/cli-manual', redirectTo: 'docs/cli-manual/commands' },
        { path: 'docs/embedded-manual', redirectTo: 'docs/embedded-manual/crabi' },
        { path: 'docs/:level', component: DocsLevel },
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
    expect(compiled.querySelector('.docs-level-card[href="/docs/beginner/language"]')).toBeTruthy();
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

  it('should open the first beginner guide directly below the beginner route', async () => {
    const harness = await RouterTestingHarness.create();
    const content = TestBed.inject(ContentService);
    await content.loaded;
    vi.spyOn(content, 'loadDocMarkdown').mockImplementation(async (_levelId, doc) => doc.intro);
    await harness.navigateByUrl('/docs/beginner', DocDetail);
    await harness.fixture.whenStable();
    const compiled = harness.fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toBe('语言指南');
    expect(compiled.querySelectorAll('.doc-article').length).toBe(1);
    expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(5);
    expect(compiled.querySelector('.doc-sidebar a.active')?.getAttribute('href')).toBe('/docs/beginner/language');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/beginner/functions"]')).toBeTruthy();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/beginner/tooling"]')).toBeTruthy();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/beginner/testing"]')).toBeTruthy();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/beginner/errors"]')).toBeTruthy();
    expect(compiled.querySelectorAll('.docs-guide-card').length).toBe(0);
  });

  it('should load shared topics from independent nested routes', async () => {
    const harness = await RouterTestingHarness.create();
    const content = TestBed.inject(ContentService);
    await content.loaded;
    vi.spyOn(content, 'loadDocMarkdown').mockImplementation(async (_levelId, doc) => doc.intro);
    await harness.navigateByUrl('/docs/intermediate/language', DocDetail);
    await harness.fixture.whenStable();
    let compiled = harness.fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.doc-article').length).toBe(1);
    expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(7);
    expect(compiled.textContent).toContain('类型系统、模式匹配与可调用值');
    expect(compiled.textContent).not.toContain('第一个程序、表达式与基础类型');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/intermediate/memory"]')).toBeTruthy();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/intermediate/standard-library"]')).toBeNull();
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/beginner/memory"]')).toBeNull();

    await harness.navigateByUrl('/docs/advanced/language', DocDetail);
    await harness.fixture.whenStable();
    compiled = harness.fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(5);
    expect(compiled.textContent).toContain('语义规则、类型边界与执行能力');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/advanced/syntax-style"]')).toBeTruthy();
    expect(compiled.querySelector('.guide-pagination a')).toBeTruthy();
  });

  it('should open the first document directly for every manual route', async () => {
    const harness = await RouterTestingHarness.create();
    const content = TestBed.inject(ContentService);
    await content.loaded;
    vi.spyOn(content, 'loadDocMarkdown').mockImplementation(async (_levelId, doc) => doc.intro);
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
      await harness.fixture.whenStable();
      const compiled = harness.fixture.nativeElement as HTMLElement;
      expect(compiled.querySelector('h1')?.textContent).toBe(firstTitle);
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
    const loadMarkdown = vi.spyOn(content, 'loadMarkdown').mockResolvedValue('# 常用容器\n\n标准库介绍。\n\n容器正文。');
    await harness.navigateByUrl('/docs/standard-library/containers', DocDetail);
    await harness.fixture.whenStable();
    const compiled = harness.fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toBe('常用容器');
    expect(compiled.querySelector('.doc-breadcrumb')?.textContent).toContain('文档中心/标准库/常用容器');
    expect(compiled.querySelector('.sidebar-title')?.textContent).toBe('标准库目录');
    expect(compiled.querySelectorAll('.doc-sidebar nav a').length).toBe(6);
    expect(compiled.querySelector('.doc-sidebar a.active')?.getAttribute('href')).toBe('/docs/standard-library/containers');
    expect(compiled.querySelector('.doc-sidebar a[href="/docs/standard-library/vec"]')).toBeTruthy();
    expect(compiled.querySelector('.markdown-body')?.textContent).toContain('标准库介绍。');
    expect(compiled.querySelector('.markdown-body')?.textContent).toContain('容器正文。');
    expect(loadMarkdown).toHaveBeenCalledWith('content/docs/standard-library/containers.md');
    expect(compiled.querySelector('.article-label')?.textContent).toContain('参考手册');
    expect(compiled.querySelector('.guide-pagination .next')?.textContent).toContain('使用 Vec');
    expect(compiled.querySelector('.article-footer a')?.getAttribute('href')).toBe('/docs');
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

    expect(fetchMock).toHaveBeenNthCalledWith(1, 'https://example.com/www/content/site-content.json', { cache: 'no-store' });
    expect(fetchMock).toHaveBeenNthCalledWith(2, 'https://example.com/www/content/docs/beginner/language.md', { cache: 'no-store' });
  });
});

describe('MarkdownService', () => {
  it('should render Markdown and sanitize raw HTML', () => {
    const service = TestBed.inject(MarkdownService);
    const html = service.render('## 标题\n\n- **项目**\n\n| 命令 | 用途 |\n|:--|:--|\n| `vyc run` | 运行脚本 |\n\n```vy\nfn main() {}\n```\n\n<script>alert(1)</script>').toString();
    expect(html).toContain('<h2');
    expect(html).toContain('<strong>项目</strong>');
    expect(html).toContain('fn main()');
    expect(html).toContain('data-language="VY"');
    expect(html).toContain('<table>');
    expect(html).toContain('<code>vyc run</code>');
    expect(html).not.toContain('<script>');
  });
});
