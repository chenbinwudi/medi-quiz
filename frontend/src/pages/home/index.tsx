import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import { BottomTab } from '@/components/BottomTab';
import { examTarget, materials } from '@/data/mock';
import './index.scss';

const quick = [
  ['章节练习', '▣', '#3478f6', '/pages/question-bank/index'],
  ['历年真题', '▣', '#3fcf85', '/pages/question-bank/index'],
  ['模拟试卷', '▣', '#ff9945', '/pages/question-bank/index'],
  ['考点速记', '▣', '#8b6cf6', '/pages/materials/index'],
  ['每日一练', '▣', '#ff5e5e', '/pages/practice/index'],
  ['错题本', '☆', '#111827', '/pages/wrong-book/index'],
  ['收藏题', '☆', '#111827', '/pages/favorite/index'],
  ['笔记', '✎', '#111827', '/pages/profile/index'],
  ['做题记录', '□', '#111827', '/pages/report/index'],
  ['学习报告', '▥', '#111827', '/pages/report/index'],
];

export default function Home() {
  return (
    <View className='page home'>
      <View className='status-space' />
      <View className='brand-row'>
        <Text className='brand'>医考通</Text>
        <Text className='days'>距离考试 <Text className='blue'>{examTarget.dayLeft}</Text> 天</Text>
      </View>
      <View className='search-row'>
        <Text className='search'>⌕ 执业医师⌄</Text>
      </View>

      <View className='hero'>
        <View>
          <Text className='hero-title'>{examTarget.slogan}</Text>
          <Text className='hero-tag'>科学备考 · 高效通关</Text>
        </View>
        <View className='paper-art'>
          <View className='paper-line' />
          <View className='paper-line short' />
          <View className='pen' />
        </View>
      </View>

      <View className='quick-grid'>
        {quick.map((item) => (
          <View key={item[0]} className='quick-item' onClick={() => Taro.navigateTo({ url: item[3] })}>
            <Text className='quick-icon' style={{ color: item[2] }}>{item[1]}</Text>
            <Text>{item[0]}</Text>
          </View>
        ))}
      </View>

      <View className='section-title'>
        <Text>今日练习</Text>
        <Text className='more'>益练习 ›</Text>
      </View>
      <View className='today card'>
        <View><Text className='num'>30</Text><Text>题目数</Text></View>
        <View><Text className='num'>25</Text><Text>做题数</Text></View>
        <View><Text className='num'>83%</Text><Text>正确率</Text></View>
      </View>

      <View className='section-title'>
        <Text>推荐资料</Text>
        <Text className='more'>更多 ›</Text>
      </View>
      {materials.slice(0, 2).map((item) => (
        <View key={item.id} className='material-line' onClick={() => Taro.navigateTo({ url: '/pages/material-detail/index' })}>
          <View className='file-icon' style={{ background: item.color }}>{item.type}</View>
          <View className='material-info'>
            <Text className='material-name'>{item.name}</Text>
            <Text className='material-meta'>{item.type} · {item.size}</Text>
          </View>
          <Text className='learned'>{item.learned}</Text>
        </View>
      ))}
      <BottomTab active='home' />
    </View>
  );
}
