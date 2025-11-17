import { View, type ViewProps, useColorScheme } from 'react-native';

// Este é um placeholder básico para permitir que o código compile.
export function ThemedView(props: ViewProps) {
  const { style, ...otherProps } = props;

  return <View style={[{ backgroundColor: '#fff' }, style]} {...otherProps} />;
}