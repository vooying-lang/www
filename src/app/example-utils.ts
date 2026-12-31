import { CodeExample } from './content';

const categories: Record<string, string> = {
  hello: '基础语法',
  concurrency: '并发编程',
  parallel: '并发编程',
  types: '类型系统',
  comptime: '编译期计算',
};

const categoryKeys: Record<string, string> = {
  基础语法: 'ex.cat.basics',
  并发编程: 'ex.cat.concurrency',
  类型系统: 'ex.cat.types',
  编译期计算: 'ex.cat.comptime',
  综合示例: 'ex.cat.general',
};

export function exampleCategory(example: CodeExample): string {
  return example.category || categories[example.id] || '综合示例';
}

export function exampleLevel(example: CodeExample): string {
  return example.level || (example.id === 'hello' ? '入门' : '进阶');
}

export function exampleCategoryKey(example: CodeExample): string {
  const category = example.category || categories[example.id];
  return (category && categoryKeys[category]) || 'ex.cat.general';
}

export function exampleLevelKey(example: CodeExample): string {
  const level = example.level || (example.id === 'hello' ? '入门' : '进阶');
  return level === '入门' ? 'ex.level.beginner' : 'ex.level.advanced';
}
