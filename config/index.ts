import type { UserConfigExport } from '@tarojs/cli';
import path from 'path';

export default {
  projectName: 'medi-quiz',
  date: '2026-06-10',
  designWidth: 375,
  deviceRatio: {
    375: 2,
    640: 2.34,
    750: 1,
    828: 1.81,
  },
  sourceRoot: 'frontend/src',
  outputRoot: 'dist',
  framework: 'react',
  compiler: {
    type: 'webpack5',
    prebundle: {
      enable: false,
    },
  },
  alias: {
    '@': path.resolve(__dirname, '..', 'frontend/src'),
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: false,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    router: {
      mode: 'hash',
    },
    postcss: {
      autoprefixer: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: false,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
  },
} satisfies UserConfigExport;
