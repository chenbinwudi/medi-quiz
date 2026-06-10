import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { BottomTab } from '@/components/BottomTab';
import { materials } from '@/data/mock';
import './index.scss';

const categories = ['考试大纲', '官方教材', '考点汇总', '思维导图', '记忆口诀', '真题解析', '临床指南', '更多资料'];

export default function Materials() {
  return (
    <PhoneShell>
      <Text className='page-title'>资料</Text>
      <View className='search-box'>⌕ 搜索资料</View>
      <View className='category-grid'>
        {categories.map((item, index) => (
          <View key={item} className='cat-item'>
            <Text className={`cat-icon c${index % 4}`}>▣</Text>
            <Text>{item}</Text>
          </View>
        ))}
      </View>
      <View className='section-title'>
        <Text>推荐资料</Text>
        <Text className='more'>更多 ›</Text>
      </View>
      {materials.map((item) => (
        <View key={item.id} className='material-row' onClick={() => Taro.navigateTo({ url: '/pages/material-detail/index' })}>
          <View className='file-icon' style={{ background: item.color }}>{item.type}</View>
          <View className='material-info'>
            <Text className='material-name'>{item.name}</Text>
            <Text className='material-meta'>{item.type} · {item.size}</Text>
          </View>
          <Text className='learned'>{item.learned}</Text>
        </View>
      ))}
      <BottomTab active='materials' />
    </PhoneShell>
  );
}
