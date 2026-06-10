"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["common"],{

/***/ "./frontend/src/components/BottomTab/index.tsx":
/*!*****************************************************!*\
  !*** ./frontend/src/components/BottomTab/index.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BottomTab": function() { return /* binding */ BottomTab; }
/* harmony export */ });
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "./node_modules/@tarojs/taro/index.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "./node_modules/react/cjs/react-jsx-runtime.production.min.js");




var tabs = [{
  key: 'home',
  label: '首页',
  icon: '⌂',
  url: '/pages/home/index'
}, {
  key: 'bank',
  label: '题库',
  icon: '▣',
  url: '/pages/question-bank/index'
}, {
  key: 'materials',
  label: '资料',
  icon: '□',
  url: '/pages/materials/index'
}, {
  key: 'profile',
  label: '我的',
  icon: '♙',
  url: '/pages/profile/index'
}];
function BottomTab(_ref) {
  var active = _ref.active;
  var go = function go(url) {
    return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateTo({
      url: url
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "bottom-tab",
    children: tabs.map(function (tab) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "tab-item ".concat(active === tab.key ? 'active' : ''),
        onClick: function onClick() {
          return go(tab.url);
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "tab-icon",
          children: tab.icon
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          children: tab.label
        })]
      }, tab.key);
    })
  });
}

/***/ }),

/***/ "./frontend/src/components/PhoneShell/index.tsx":
/*!******************************************************!*\
  !*** ./frontend/src/components/PhoneShell/index.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PhoneShell": function() { return /* binding */ PhoneShell; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "./node_modules/react/cjs/react-jsx-runtime.production.min.js");



function PhoneShell(_ref) {
  var title = _ref.title,
    showBack = _ref.showBack,
    right = _ref.right,
    children = _ref.children;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "status-space"
    }), title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "nav-title",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "back",
        children: showBack ? '‹' : ''
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "muted",
        children: right !== null && right !== void 0 ? right : ''
      })]
    }), children]
  });
}

/***/ }),

/***/ "./frontend/src/data/mock.ts":
/*!***********************************!*\
  !*** ./frontend/src/data/mock.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "examTarget": function() { return /* binding */ examTarget; },
/* harmony export */   "favoriteQuestions": function() { return /* binding */ favoriteQuestions; },
/* harmony export */   "materials": function() { return /* binding */ materials; },
/* harmony export */   "questions": function() { return /* binding */ questions; },
/* harmony export */   "report": function() { return /* binding */ report; },
/* harmony export */   "subjects": function() { return /* binding */ subjects; },
/* harmony export */   "wrongQuestions": function() { return /* binding */ wrongQuestions; }
/* harmony export */ });
var examTarget = {
  name: '执业医师（医学综合）',
  dayLeft: 126,
  slogan: '2024 执业医师考试 全程备考规划'
};
var subjects = [{
  id: 1,
  name: '基础医学综合',
  done: 235,
  total: 664,
  percent: 35
}, {
  id: 2,
  name: '医学人文综合',
  done: 120,
  total: 600,
  percent: 20
}, {
  id: 3,
  name: '临床医学综合',
  done: 0,
  total: 586,
  percent: 0
}, {
  id: 4,
  name: '预防医学综合',
  done: 0,
  total: 512,
  percent: 0
}, {
  id: 5,
  name: '中医学基础',
  done: 0,
  total: 423,
  percent: 0
}, {
  id: 6,
  name: '中医临床医学',
  done: 0,
  total: 557,
  percent: 0
}, {
  id: 7,
  name: '口腔医学综合',
  done: 0,
  total: 389,
  percent: 0
}, {
  id: 8,
  name: '公共卫生综合',
  done: 0,
  total: 312,
  percent: 0
}];
var questions = [{
  id: 120,
  type: 'single',
  tag: '单选题',
  stem: '关于药品质量标准的说法，错误的是（ ）。',
  chapter: '第一章 药品与药品质量标准',
  options: [{
    key: 'A',
    text: '药品质量标准是药品生产、检验、贸易的法定依据'
  }, {
    key: 'B',
    text: '国家药品标准分为中国药典、国家药品标准和地方药品标准'
  }, {
    key: 'C',
    text: '药品质量标准是衡量药品质量是否合格的唯一标准'
  }, {
    key: 'D',
    text: '药品质量标准应当科学合理、先进、可操作性强'
  }, {
    key: 'E',
    text: '药品质量标准由国务院药品监督管理部门制定'
  }],
  officialAnswer: 'C',
  userAnswer: 'C',
  officialAnalysis: '官方解析：药品质量标准是药品质量控制的重要依据，但考试中应注意“唯一标准”等绝对化表述。以国家药品标准及现行考试大纲为准。',
  aiAssist: 'AI 辅助内容，仅供学习参考：本题考查药品质量标准的性质与层级。遇到“唯一、全部、必须”等绝对化词语时，需要结合官方教材判断。本内容不构成医学诊疗建议。'
}, {
  id: 121,
  type: 'multiple',
  tag: '多选题',
  stem: '药物的血浆蛋白结合率主要受以下因素影响，除外（ ）。',
  chapter: '第二章 药物的体内过程',
  options: [{
    key: 'A',
    text: '药物理化性质'
  }, {
    key: 'B',
    text: '血浆蛋白浓度'
  }, {
    key: 'C',
    text: '药物相互作用'
  }, {
    key: 'D',
    text: '给药时间是否在清晨'
  }],
  officialAnswer: 'D',
  userAnswer: 'B',
  officialAnalysis: '官方解析：血浆蛋白结合受药物性质、蛋白浓度和竞争性结合影响。',
  aiAssist: 'AI 辅助内容，仅供学习参考：可将该考点理解为“药物、蛋白、竞争者”三类影响因素。'
}];
var wrongQuestions = [{
  id: 120,
  tag: '单选题',
  title: '关于药品质量标准的说法，错误的是（ ）。',
  chapter: '第一章 药品与药品质量标准',
  count: 2,
  date: '2024-04-20'
}, {
  id: 121,
  tag: '多选题',
  title: '药物的血浆蛋白结合率主要受以下因素影响，除外（ ）。',
  chapter: '第二章 药物的体内过程',
  count: 1,
  date: '2024-04-18'
}, {
  id: 122,
  tag: '单选题',
  title: '下列属于药品不良反应的是（ ）。',
  chapter: '第三章 药物的作用与作用机制',
  count: 1,
  date: '2024-04-16'
}, {
  id: 123,
  tag: '单选题',
  title: '根据药物的作用机制，将降压药物分类不包括（ ）。',
  chapter: '第四章 常用药物的作用机制',
  count: 3,
  date: '2024-04-15'
}];
var favoriteQuestions = [{
  id: 201,
  tag: '单选题',
  title: '药物的首过效应主要发生在（ ）。',
  chapter: '第二章 药物的体内过程',
  date: '2024-04-20'
}, {
  id: 202,
  tag: '多选题',
  title: '下列关于药品有效期的说法，正确的是（ ）。',
  chapter: '第一章 药品与药品质量标准',
  date: '2024-04-18'
}, {
  id: 203,
  tag: '单选题',
  title: '阿司匹林的主要不良反应是（ ）。',
  chapter: '第四章 常用药物的作用机制',
  date: '2024-04-16'
}, {
  id: 204,
  tag: '单选题',
  title: '关于生物利用度的说法，错误的是（ ）。',
  chapter: '第二章 药物的体内过程',
  date: '2024-04-15'
}];
var materials = [{
  id: 1,
  name: '2024年执业医师考试大纲（医学综合）',
  type: 'PDF',
  size: '2.4M',
  learned: '1234人已学',
  color: '#3578ff'
}, {
  id: 2,
  name: '执业医师高频考点汇总（内部资料）',
  type: 'PDF',
  size: '1.8M',
  learned: '987人已学',
  color: '#55d3b4'
}, {
  id: 3,
  name: '历年真题及解析（2019-2023）',
  type: 'PDF',
  size: '5.6M',
  learned: '2468人已学',
  color: '#56c7a9'
}, {
  id: 4,
  name: '思维导图：医学综合知识框架',
  type: 'XMind',
  size: '3.2M',
  learned: '765人已学',
  color: '#f65d92'
}];
var report = {
  trend: [72, 76, 80, 85, 88, 90, 86],
  dates: ['04-14', '04-15', '04-16', '04-17', '04-18', '04-19', '04-20'],
  total: 325,
  correct: 280,
  accuracy: '85%',
  distribution: [{
    name: '单选题',
    value: 120,
    ratio: '60%',
    color: '#42c9c2'
  }, {
    name: '多选题',
    value: 60,
    ratio: '30%',
    color: '#ffaf48'
  }, {
    name: '不定项',
    value: 20,
    ratio: '10%',
    color: '#3478f6'
  }]
};

/***/ })

}]);
//# sourceMappingURL=common.js.map