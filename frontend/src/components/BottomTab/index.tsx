import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import './index.scss';

const tabs = [
  { key: 'home', label: '首页', icon: '⌂', url: '/pages/home/index' },
  { key: 'bank', label: '题库', icon: '▣', url: '/pages/question-bank/index' },
  { key: 'materials', label: '资料', icon: '□', url: '/pages/materials/index' },
  { key: 'profile', label: '我的', icon: '♙', url: '/pages/profile/index' },
];

export function BottomTab({ active }: { active: string }) {
  const go = (url: string) => Taro.navigateTo({ url });

  return (
    <View className='bottom-tab'>
      {tabs.map((tab) => (
        <View key={tab.key} className={`tab-item ${active === tab.key ? 'active' : ''}`} onClick={() => go(tab.url)}>
          <Text className='tab-icon'>{tab.icon}</Text>
          <Text>{tab.label}</Text>
        </View>
      ))}
    </View>
  );
}
