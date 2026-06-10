import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { wrongQuestions } from '@/data/mock';
import './index.scss';

export default function WrongBook() {
  return (
    <PhoneShell title='错题本' showBack right='编辑'>
      <View className='filter-row'>
        <Text className='filter-active'>全部错题</Text>
        <Text>按章节</Text>
        <Text>按题型</Text>
      </View>
      <Text className='total'>共128题</Text>
      <View className='list'>
        {wrongQuestions.map((item) => (
          <View key={item.id} className='list-card'>
            <Text className='pill'>{item.tag}</Text>
            <Text className='q-title'>{item.title}</Text>
            <Text className='q-meta'>章节：{item.chapter}</Text>
            <View className='list-foot'>
              <Text>错误次数：<Text className='danger'>{item.count}</Text></Text>
              <Text>{item.date}</Text>
            </View>
          </View>
        ))}
      </View>
      <View className='primary-btn fixed-btn'>错题重做</View>
    </PhoneShell>
  );
}
