import { CodeExample } from './content';

const categories: Record<string, string> = {
  hello: '基础语法',
  concurrency: '并发编程',
  parallel: '并发编程',
  types: '类型系统',
  comptime: '编译期计算',
};

export function exampleCategory(example: CodeExample): string {
  return example.category || categories[example.id] || '综合示例';
}

export function exampleLevel(example: CodeExample): string {
  return example.level || (example.id === 'hello' ? '入门' : '进阶');
}
