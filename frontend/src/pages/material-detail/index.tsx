import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { materials } from '@/data/mock';
import './index.scss';

const detail = materials[0];

export default function MaterialDetail() {
  return (
    <PhoneShell title='资料详情' showBack>
      <View className='detail-head card'>
        <View className='big-file'>{detail.type}</View>
        <View className='detail-info'>
          <Text className='detail-title'>{detail.name}</Text>
          <Text className='detail-meta'>{detail.type} · {detail.size}</Text>
          <Text className='detail-meta'>{detail.learned}</Text>
        </View>
        <View className='fav'>☆<Text>收藏</Text></View>
      </View>
      <View className='detail-tabs'>
        <Text className='active'>简介</Text>
        <Text>目录</Text>
      </View>
      <View className='intro'>
        <Text className='intro-title'>资料简介</Text>
        <Text className='intro-text'>
          本资料依据最新考试大纲整理，包含考试范围、考试要求、知识点分布等内容，帮助考生全面了解考试要求，科学备考。
        </Text>
        <View className='kv'><Text>适用科目</Text><Text>执业医师（医学综合）</Text></View>
        <View className='kv'><Text>资料类型</Text><Text>考试大纲</Text></View>
        <View className='kv'><Text>更新日期</Text><Text>2024-03-20</Text></View>
        <View className='kv'><Text>资料大小</Text><Text>2.4M</Text></View>
      </View>
      <View className='detail-actions'>
        <Text className='ghost-btn'>分享</Text>
        <Text className='primary-btn'>立即学习</Text>
      </View>
    </PhoneShell>
  );
}
