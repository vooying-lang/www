import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { DocLevel } from './content';

@Component({
  selector: 'app-docs-center',
  imports: [RouterLink],
  templateUrl: './docs-center.html',
  styleUrl: './docs.scss',
})
export class DocsCenter {
  protected readonly levels = signal<DocLevel[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly referenceLinks = [
    { title: '标准库', description: '详尽的 vylang 标准库与常用 API 手册。', route: ['/docs', 'standard-library', 'containers'] },
    { title: '版本指南', description: '了解语言版本、条件编译与特性门禁。', route: ['/docs', 'version-guide', 'attributes'] },
    { title: 'VY 手册', description: 'vylang 的项目构建与包管理工具。', route: ['/docs', 'vy-manual', 'commands'] },
    { title: '语言手册', description: '从第一个程序开始，系统理解语言基础。', route: ['/docs', 'language-manual', 'first-program'] },
    { title: 'VYC 手册', description: '熟悉 vylang 编译器中可用的命令与选项。', route: ['/docs', 'vyc-manual', 'commands'] },
    { title: '编译错误索引表', description: '理解常见编译错误及对应的排查方式。', route: ['/docs', 'error-index', 'check'] },
  ];
  protected readonly applicationLinks = [
    { title: '命令行手册', description: '学习使用脚本执行、静态检查与原生编译命令。', route: ['/docs', 'cli-manual', 'commands'] },
    { title: '嵌入式手册', description: '了解裸机、底层接口与嵌入式能力边界。', route: ['/docs', 'embedded-manual', 'crabi'] },
  ];

  constructor(private readonly content: ContentService) {
    void this.loadLevels();
  }

  protected retry(): void {
    void this.loadLevels();
  }

  private async loadLevels(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      await this.content.load();
      this.levels.set(this.content.content().docLevels);
    } catch {
      this.error.set('暂时无法读取官网教程，请刷新页面重试。');
    } finally {
      this.loading.set(false);
    }
  }
}
