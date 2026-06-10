import { View, Text } from '@tarojs/components';
import './index.scss';

type Props = {
  title?: string;
  showBack?: boolean;
  right?: string;
  children: React.ReactNode;
};

export function PhoneShell({ title, showBack, right, children }: Props) {
  return (
    <View className='page'>
      <View className='status-space' />
      {title && (
        <View className='nav-title'>
          <Text className='back'>{showBack ? '‹' : ''}</Text>
          <Text>{title}</Text>
          <Text className='muted'>{right ?? ''}</Text>
        </View>
      )}
      {children}
    </View>
  );
}
