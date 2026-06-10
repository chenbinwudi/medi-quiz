import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { BottomTab } from '@/components/BottomTab';
import { examTarget, subjects } from '@/data/mock';
import './index.scss';

export default function QuestionBank() {
  return (
    <PhoneShell>
      <View className='bank-head'>
        <Text className='bank-title'>题库</Text>
        <Text>⌕</Text>
      </View>
      <Text className='exam-name'>{examTarget.name}⌄</Text>
      <View className='tabs'>
        {['章节练习', '历年真题', '模拟试卷', '考点速记'].map((tab, index) => (
          <Text key={tab} className={index === 0 ? 'active' : ''}>{tab}</Text>
        ))}
      </View>
      <View className='progress-card card'>
        <View className='progress-top'>
          <Text>总体进度 <Text className='green'>35%</Text></Text>
          <Text>已学 235/6643</Text>
        </View>
        <View className='bar'><View className='bar-inner' /></View>
      </View>
      <View className='subject-list'>
        {subjects.map((item) => (
          <View key={item.id} className='subject-row' onClick={() => Taro.navigateTo({ url: '/pages/practice/index' })}>
            <Text className='plus'>＋</Text>
            <Text className='subject-name'>{item.name}</Text>
            <Text className='subject-count'>{item.done}/{item.total}</Text>
            <Text className='subject-percent'>{item.percent}%</Text>
          </View>
        ))}
      </View>
      <BottomTab active='bank' />
    </PhoneShell>
  );
}
