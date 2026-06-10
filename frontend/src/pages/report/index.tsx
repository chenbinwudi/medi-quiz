import { View, Text } from '@tarojs/components';
import { PhoneShell } from '@/components/PhoneShell';
import { BottomTab } from '@/components/BottomTab';
import { report } from '@/data/mock';
import './index.scss';

export default function Report() {
  return (
    <PhoneShell title='学习报告' showBack>
      <View className='report-tabs'>
        <Text className='active'>学习数据</Text>
        <Text>能力分析</Text>
      </View>
      <View className='report-card card'>
        <Text className='card-title'>正确率趋势</Text>
        <View className='chart'>
          {report.trend.map((point, index) => (
            <View key={report.dates[index]} className='chart-col'>
              <Text className='point-label'>{point}%</Text>
              <View className='dot' style={{ bottom: `${point - 54}px` }} />
              <Text className='date'>{report.dates[index]}</Text>
            </View>
          ))}
          <View className='chart-line' />
        </View>
      </View>
      <View className='report-card card'>
        <Text className='card-title'>做题战绩</Text>
        <View className='score-grid'>
          <View><Text className='score'>{report.total}</Text><Text>做题数</Text></View>
          <View><Text className='score'>{report.correct}</Text><Text>正确数</Text></View>
          <View><Text className='score'>{report.accuracy}</Text><Text>正确率</Text></View>
        </View>
      </View>
      <View className='report-card card'>
        <Text className='card-title'>题型分布</Text>
        <View className='donut-row'>
          <View className='donut' />
          <View className='legend'>
            {report.distribution.map((item) => (
              <View key={item.name} className='legend-row'>
                <Text className='legend-dot' style={{ background: item.color }} />
                <Text>{item.name}</Text>
                <Text>{item.value} ({item.ratio})</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <BottomTab active='profile' />
    </PhoneShell>
  );
}
