import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

const requiredFiles = [
  'package.json',
  'frontend/src/app.ts',
  'frontend/src/app.config.ts',
  'frontend/src/app.scss',
  'frontend/src/index.html',
  'frontend/src/data/mock.ts',
  'frontend/src/components/PhoneShell/index.tsx',
  'frontend/src/components/BottomTab/index.tsx',
  'frontend/src/components/QuestionCard/index.tsx',
  'frontend/src/pages/home/index.tsx',
  'frontend/src/pages/question-bank/index.tsx',
  'frontend/src/pages/practice/index.tsx',
  'frontend/src/pages/wrong-book/index.tsx',
  'frontend/src/pages/favorite/index.tsx',
  'frontend/src/pages/report/index.tsx',
  'frontend/src/pages/materials/index.tsx',
  'frontend/src/pages/material-detail/index.tsx',
  'frontend/src/pages/profile/index.tsx',
];

const requiredText = [
  ['frontend/src/data/mock.ts', 'officialAnalysis'],
  ['frontend/src/data/mock.ts', 'aiAssist'],
  ['frontend/src/data/mock.ts', 'AI 辅助内容，仅供学习参考'],
  ['frontend/src/components/QuestionCard/index.tsx', '官方答案'],
  ['frontend/src/components/QuestionCard/index.tsx', 'AI 辅助解析'],
  ['frontend/src/data/mock.ts', '2024 执业医师考试'],
  ['frontend/src/pages/question-bank/index.tsx', '章节练习'],
  ['frontend/src/pages/profile/index.tsx', '会员中心'],
];

const missing = requiredFiles.filter((file) => !existsSync(join(root, file)));
if (missing.length) {
  console.error(`Missing required files:\n${missing.map((file) => `- ${file}`).join('\n')}`);
  process.exit(1);
}

const textFailures = requiredText.filter(([file, text]) => {
  const content = readFileSync(join(root, file), 'utf8');
  return !content.includes(text);
});

if (textFailures.length) {
  console.error(
    `Missing required content:\n${textFailures
      .map(([file, text]) => `- ${file}: ${text}`)
      .join('\n')}`,
  );
  process.exit(1);
}

console.log('Frontend scaffold validation passed.');
