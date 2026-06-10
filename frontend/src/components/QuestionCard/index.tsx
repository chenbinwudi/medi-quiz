import { View, Text } from '@tarojs/components';
import type { questions } from '@/data/mock';
import './index.scss';

type Question = (typeof questions)[number];

export function QuestionCard({ question }: { question: Question }) {
  return (
    <View className='question-card'>
      <Text className='pill'>{question.tag}</Text>
      <Text className='progress'>1/{question.id}</Text>
      <View className='stem'>{question.stem}</View>
      <View className='options'>
        {question.options.map((option) => (
          <View key={option.key} className={`option ${option.key === question.userAnswer ? 'selected' : ''}`}>
            <Text className='option-key'>{option.key}</Text>
            <Text className='option-text'>{option.text}</Text>
          </View>
        ))}
      </View>
      <View className='answer-card'>
        <View className='answer-col'>
          <Text className='answer-label'>官方答案</Text>
          <Text className='answer-value'>{question.officialAnswer}</Text>
        </View>
        <View className='answer-col'>
          <Text className='answer-label'>您的答案</Text>
          <Text className='answer-value'>{question.userAnswer}</Text>
        </View>
      </View>
      <View className='analysis official'>
        <Text className='analysis-title'>官方解析</Text>
        <Text>{question.officialAnalysis}</Text>
      </View>
      <View className='analysis ai'>
        <Text className='analysis-title'>AI 辅助解析</Text>
        <Text>{question.aiAssist}</Text>
      </View>
    </View>
  );
}
