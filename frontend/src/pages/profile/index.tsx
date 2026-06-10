import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { BottomTab } from '@/components/BottomTab';
import './index.scss';

const study = [
  ['错题本', '▣', '/pages/wrong-book/index'],
  ['收藏题', '☆', '/pages/favorite/index'],
  ['笔记', '✎', '/pages/profile/index'],
  ['做题记录', '□', '/pages/report/index'],
  ['学习报告', '▥', '/pages/report/index'],
];

const menu = ['我的订单', '下载管理', '我的资料', '我的笔记', '帮助与反馈', '设置'];

export default function Profile() {
  return (
    <PhoneShell>
      <View className='user-card'>
        <View className='avatar'>医</View>
        <View className='user-info'>
          <Text className='user-name'>医考小助手</Text>
          <Text className='user-id'>ID: 12345678</Text>
        </View>
        <Text>›</Text>
      </View>
      <View className='vip-card'>
        <View>
          <Text className='vip-title'>会员中心</Text>
          <Text className='vip-sub'>开通会员，享尊贵权益</Text>
        </View>
        <Text className='vip-btn'>立即开通</Text>
      </View>
      <Text className='mine-title'>我的学习</Text>
      <View className='study-grid'>
        {study.map((item) => (
          <View key={item[0]} onClick={() => Taro.navigateTo({ url: item[2] })}>
            <Text className='study-icon'>{item[1]}</Text>
            <Text>{item[0]}</Text>
          </View>
        ))}
      </View>
      <View className='menu-card'>
        {menu.map((item) => (
          <View key={item} className='menu-row'>
            <Text>{item}</Text>
            <Text className='muted'>›</Text>
          </View>
        ))}
      </View>
      <BottomTab active='profile' />
    </PhoneShell>
  );
}
