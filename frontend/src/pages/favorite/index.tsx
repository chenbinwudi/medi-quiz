import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { favoriteQuestions } from '@/data/mock';
import './index.scss';

export default function Favorite() {
  return (
    <PhoneShell title='我的收藏' showBack right='编辑'>
      <View className='filter-row'>
        <Text className='filter-active'>全部收藏</Text>
        <Text>按章节</Text>
        <Text>按题型</Text>
      </View>
      <Text className='total'>共89题</Text>
      {favoriteQuestions.map((item) => (
        <View key={item.id} className='list-card'>
          <Text className='pill'>{item.tag}</Text>
          <Text className='q-title'>{item.title}</Text>
          <Text className='q-meta'>章节：{item.chapter}</Text>
          <View className='list-foot'><Text /> <Text>{item.date}</Text></View>
        </View>
      ))}
      <View className='primary-btn fixed-btn'>查看收藏</View>
    </PhoneShell>
  );
}
