import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { QuestionCard } from '@/components/QuestionCard';
import { questions } from '@/data/mock';
import './index.scss';

export default function Practice() {
  return (
    <PhoneShell title='章节练习' showBack right='⚙ ⋯'>
      <QuestionCard question={questions[0]} />
      <View className='practice-actions'>
        <View><Text className='action-icon'>☆</Text><Text>收藏</Text></View>
        <View><Text className='action-icon'>✎</Text><Text>笔记</Text></View>
        <View><Text className='action-icon'>▦</Text><Text>答题卡</Text></View>
        <Text className='ghost-btn'>上一题</Text>
        <Text className='next-btn'>下一题</Text>
      </View>
    </PhoneShell>
  );
}
