import {
  afterRenderEffect,
  Component,
  ElementRef,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { copyText } from './copy-text';
import { I18nService } from './i18n/i18n.service';
import { DEFAULT_LOCALE, LocaleCode } from './i18n/locales';
import { MarkdownService } from './markdown.service';
import { markdownTitle, metaString, parseFrontmatter, stripLeadingH1 } from './markdown-meta';

interface ReleaseInfo {
  tag: string;
  prerelease: boolean;
  assets: Record<string, string>;
}

interface DownloadLabels {
  version: string;
  preview: string;
  latest: string;
  download: string;
  unavailable: string;
  allVersions: string;
  hint: string;
}

const REPO = 'vooying-lang/vyc_preview';
const DEFAULT_TAG = '0.27';

const DOWNLOAD_LABELS: Record<LocaleCode, DownloadLabels> = {
  'zh-CN': {
    version: '版本',
    preview: '预览版',
    latest: '最新',
    download: '下载',
    unavailable: '暂未提供',
    allVersions: '全部历史版本',
    hint: '选择版本后，点击对应平台的下载按钮直接获取二进制文件。',
  },
  'zh-TW': {
    version: '版本',
    preview: '預覽版',
    latest: '最新',
    download: '下載',
    unavailable: '暫未提供',
    allVersions: '全部歷史版本',
    hint: '選擇版本後，點擊對應平台的下載按鈕直接取得二進位檔案。',
  },
  en: {
    version: 'Version',
    preview: 'preview',
    latest: 'latest',
    download: 'Download',
    unavailable: 'Unavailable',
    allVersions: 'All releases',
    hint: 'Pick a version, then click a platform button to download its binary directly.',
  },
  ja: {
    version: 'バージョン',
    preview: 'プレビュー',
    latest: '最新',
    download: 'ダウンロード',
    unavailable: '未提供',
    allVersions: 'すべてのリリース',
    hint: 'バージョンを選び、各プラットフォームのボタンから直接バイナリをダウンロードできます。',
  },
  ko: {
    version: '버전',
    preview: '프리뷰',
    latest: '최신',
    download: '다운로드',
    unavailable: '미제공',
    allVersions: '전체 릴리스',
    hint: '버전을 선택한 뒤 각 플랫폼 버튼을 눌러 바이너리를 바로 다운로드하세요.',
  },
  es: {
    version: 'Versión',
    preview: 'preview',
    latest: 'reciente',
    download: 'Descargar',
    unavailable: 'No disponible',
    allVersions: 'Todas las versiones',
    hint: 'Elige una versión y pulsa el botón de tu plataforma para descargar el binario directamente.',
  },
  fr: {
    version: 'Version',
    preview: 'préversion',
    latest: 'récente',
    download: 'Télécharger',
    unavailable: 'Indisponible',
    allVersions: 'Toutes les versions',
    hint: 'Choisissez une version puis cliquez sur le bouton de votre plateforme pour télécharger le binaire.',
  },
  de: {
    version: 'Version',
    preview: 'Vorschau',
    latest: 'neueste',
    download: 'Download',
    unavailable: 'Nicht verfügbar',
    allVersions: 'Alle Versionen',
    hint: 'Version wählen und direkt über den Button der jeweiligen Plattform die Binärdatei herunterladen.',
  },
  pt: {
    version: 'Versão',
    preview: 'prévia',
    latest: 'mais recente',
    download: 'Baixar',
    unavailable: 'Indisponível',
    allVersions: 'Todas as versões',
    hint: 'Escolha uma versão e clique no botão da plataforma para baixar o binário diretamente.',
  },
  ru: {
    version: 'Версия',
    preview: 'превью',
    latest: 'последняя',
    download: 'Скачать',
    unavailable: 'Недоступно',
    allVersions: 'Все версии',
    hint: 'Выберите версию и нажмите кнопку нужной платформы, чтобы сразу скачать бинарный файл.',
  },
};

@Component({
  selector: 'app-tooling-page',
  imports: [RouterLink],
  templateUrl: './tooling.html',
  styleUrl: './tooling.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ToolingPage {
  protected readonly pageTitle = signal('');
  protected readonly subtitle = signal('');
  protected readonly body = signal('');
  protected readonly fallback = signal(false);
  protected readonly loading = signal(true);
  protected readonly versions = signal<ReleaseInfo[]>([
    { tag: DEFAULT_TAG, prerelease: true, assets: {} },
  ]);
  protected readonly selectedTag = signal(DEFAULT_TAG);
  protected readonly t = (key: string) => this.i18n.t(key);
  protected readonly dlLabels = computed(
    () => DOWNLOAD_LABELS[this.i18n.locale()] ?? DOWNLOAD_LABELS.en,
  );
  private readonly versionBarRef = viewChild<ElementRef<HTMLElement>>('versionBar');
  private readonly markdownService = inject(MarkdownService);
  private readonly content = inject(ContentService);
  private readonly i18n = inject(I18nService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private loadToken = 0;
  private versionChosenByUser = false;
  private copyTimer?: ReturnType<typeof setTimeout>;

  protected readonly toc = computed(() =>
    this.markdownService.headings(this.body(), 'tooling').filter((item) => item.level === 2),
  );
  protected readonly rendered = computed(() =>
    this.markdownService.render(this.body(), 'tooling'),
  );

  constructor() {
    effect(() => {
      void this.load(this.i18n.locale());
    });
    void this.loadVersions();
    afterRenderEffect(() => {
      this.rendered();
      this.selectedTag();
      this.versions();
      this.dlLabels();
      this.enhanceContent();
    });
  }

  protected selectVersion(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value) {
      this.versionChosenByUser = true;
      this.selectedTag.set(value);
    }
  }

  protected async onContentClick(event: MouseEvent): Promise<void> {
    const target = event.target as HTMLElement;
    const dlButton = target.closest('.tp-dl-btn.disabled');
    if (dlButton) {
      event.preventDefault();
      return;
    }
    const button = target.closest<HTMLButtonElement>('.tp-copy');
    if (!button) return;
    const code = button.parentElement?.querySelector('code')?.textContent ?? '';
    await copyText(code);
    clearTimeout(this.copyTimer);
    button.textContent = this.i18n.t('quickstart.copied');
    button.classList.add('copied');
    this.copyTimer = setTimeout(() => {
      button.textContent = this.i18n.t('common.copy');
      button.classList.remove('copied');
    }, 1800);
  }

  private async loadVersions(): Promise<void> {
    try {
      const response = await fetch(
        `https://api.github.com/repos/${REPO}/releases?per_page=50`,
        { cache: 'no-store' },
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data: unknown = await response.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error('No releases');
      const list: ReleaseInfo[] = data
        .filter((item) => item && typeof item.tag_name === 'string' && !item.draft)
        .map((item) => ({
          tag: String(item.tag_name),
          prerelease: Boolean(item.prerelease),
          assets: Object.fromEntries(
            (Array.isArray(item.assets) ? item.assets : [])
              .filter((asset: { name?: unknown }) => asset && typeof asset.name === 'string')
              .map((asset: { name: string; browser_download_url: string }) => [
                String(asset.name),
                String(asset.browser_download_url),
              ]),
          ),
        }));
      if (!list.length) throw new Error('No release tags');
      this.versions.set(list);
      if (!this.versionChosenByUser || !list.some((item) => item.tag === this.selectedTag())) {
        this.selectedTag.set(list[0].tag);
      }
    } catch {
      if (!this.versions().length) {
        this.versions.set([{ tag: DEFAULT_TAG, prerelease: true, assets: {} }]);
        this.selectedTag.set(DEFAULT_TAG);
      }
    }
  }

  private resolveDownload(filename: string): { url: string; enabled: boolean } {
    const tag = this.selectedTag();
    const release = this.versions().find((item) => item.tag === tag);
    const assetUrl = release?.assets[filename];
    if (assetUrl) return { url: assetUrl, enabled: true };
    const uploadedCount = release ? Object.keys(release.assets).length : 0;
    const enabled = uploadedCount === 0 && filename.startsWith('vyc-x86_64-unknown-linux-gnu');
    return {
      url: `https://github.com/${REPO}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(filename)}`,
      enabled,
    };
  }

  private async load(locale: LocaleCode): Promise<void> {
    const token = ++this.loadToken;
    this.loading.set(true);
    this.fallback.set(false);
    await this.content.loaded;
    if (token !== this.loadToken || this.i18n.locale() !== locale) return;
    try {
      const raw = await this.content.loadMarkdown('content/pages/tooling.md');
      if (token !== this.loadToken || this.i18n.locale() !== locale) return;
      this.fallback.set(
        locale !== DEFAULT_LOCALE && this.content.isFallback('content/pages/tooling.md'),
      );
      const { meta, body } = parseFrontmatter(raw);
      this.pageTitle.set(metaString(meta, 'title') ?? markdownTitle(body) ?? '');
      this.subtitle.set(metaString(meta, 'subtitle') ?? '');
      this.body.set(stripLeadingH1(body));
    } catch {
      if (token !== this.loadToken) return;
      this.pageTitle.set('');
      this.subtitle.set('');
      this.body.set('');
    }
    this.loading.set(false);
  }

  private enhanceContent(): void {
    const root = (this.host.nativeElement as HTMLElement).querySelector('.tp-markdown');
    if (!root || !root.querySelector('h2')) return;
    if (!root.querySelector('.tp-section')) {
      let section: HTMLElement | null = null;
      let intro: HTMLElement | null = null;
      for (const child of Array.from(root.children)) {
        if (child.tagName === 'H2') {
          section = document.createElement('section');
          section.className = 'tp-section';
          root.insertBefore(section, child);
          section.appendChild(child);
        } else if (section) {
          section.appendChild(child);
        } else {
          if (!intro) {
            intro = document.createElement('div');
            intro.className = 'tp-intro';
            root.insertBefore(intro, child);
          }
          intro.appendChild(child);
        }
      }
    }
    root.querySelectorAll('pre').forEach((pre) => {
      if (pre.querySelector('.tp-copy')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tp-copy';
      button.textContent = this.i18n.t('common.copy');
      pre.appendChild(button);
    });
    root.querySelectorAll('a[href^="https://"], a[href^="http://"]').forEach((anchor) => {
      if (anchor.classList.contains('tp-dl-btn')) return;
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    });
    this.enhanceDownloadTable(root);
  }

  private enhanceDownloadTable(root: Element): void {
    const tableWrap = Array.from(root.querySelectorAll<HTMLElement>('.markdown-table')).find(
      (wrap) =>
        Array.from(wrap.querySelectorAll('td code')).some((el) =>
          el.textContent?.trim().startsWith('vyc-'),
        ),
    );
    if (!tableWrap) return;
    const verBar = this.versionBarRef()?.nativeElement as HTMLElement | undefined;
    if (verBar && verBar.nextElementSibling !== tableWrap) {
      tableWrap.parentElement?.insertBefore(verBar, tableWrap);
    }

    const dl = this.dlLabels();
    const theadRow = tableWrap.querySelector('thead tr');
    if (theadRow) {
      let th = theadRow.querySelector<HTMLTableCellElement>('th.tp-dl-th');
      if (!th) {
        th = document.createElement('th');
        th.className = 'tp-dl-th';
        theadRow.appendChild(th);
      }
      th.textContent = dl.download;
    }

    tableWrap.querySelectorAll('tbody tr').forEach((tr) => {
      const filename = Array.from(tr.querySelectorAll('td code'))
        .map((el) => el.textContent?.trim() ?? '')
        .find((text) => text.startsWith('vyc-'));
      if (!filename) return;
      let td = tr.querySelector<HTMLTableCellElement>('td.tp-dl-td');
      if (!td) {
        td = document.createElement('td');
        td.className = 'tp-dl-td';
        tr.appendChild(td);
      }
      let link = td.querySelector<HTMLAnchorElement>('a.tp-dl-btn');
      if (!link) {
        link = document.createElement('a');
        link.className = 'tp-dl-btn';
        td.appendChild(link);
      }
      const { url, enabled } = this.resolveDownload(filename);
      link.classList.toggle('disabled', !enabled);
      link.textContent = enabled ? `${dl.download} ↓` : dl.unavailable;
      if (enabled) {
        link.setAttribute('href', url);
        link.setAttribute('rel', 'noopener');
        link.removeAttribute('aria-disabled');
      } else {
        link.removeAttribute('href');
        link.setAttribute('aria-disabled', 'true');
      }
    });
  }
}
