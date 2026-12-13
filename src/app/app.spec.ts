import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LandingPage } from './landing';
import { DocsCenter } from './docs-center';
import { MarkdownService } from './markdown.service';
import { ExamplesCenter } from './examples-center';
import { DonationPage } from './donation';
import { DonationService } from './donation.service';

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

  it('should link the syntax experiment to its detailed guide', async () => {
    const fixture = await render('features');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.syntax-card h3')?.textContent).toContain('同一语义');
    expect(compiled.querySelector('.syntax-card a')?.getAttribute('href')).toBe('/docs/syntax-style');
    expect(compiled.querySelector('.page-markdown')?.textContent ?? '').not.toContain('配置模型');
  });
});

describe('DocsCenter', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DocsCenter], providers: [provideRouter([])] }).compileComponents();
  });

  it('should present website guides with page-local navigation', async () => {
    const fixture = TestBed.createComponent(DocsCenter);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.grammar-document').length).toBe(1);
    expect(compiled.querySelectorAll('.docs-nav-group a').length).toBe(14);
    expect(compiled.querySelector('.docs-nav-group a[href="/docs#syntax-style"]')).toBeTruthy();
    expect(compiled.querySelector('.docs-nav-group a[href="/docs#compiler-check"]')).toBeNull();
    expect(compiled.querySelector('.docs-nav-group a[href="/docs#memory"]')).toBeTruthy();
    expect(compiled.textContent).toContain('官网阅读版');
    expect(compiled.textContent).toContain('语言版本声明');
    expect(compiled.querySelector('.guide-pagination')).toBeTruthy();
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
