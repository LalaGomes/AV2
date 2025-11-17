import { Text, type TextProps } from 'react-native';
import React from 'react';

// Define as propriedades de tipo (usadas no index.tsx e explore.tsx)
export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

// Este é um placeholder básico para permitir que o código compile.
export function ThemedText(props: ThemedTextProps) {
  const { style, type, ...rest } = props;

  return (
    <Text
      style={[
        { color: '#333' }, // Cor padrão escura
        style,
        type === 'title' && { fontSize: 32, fontWeight: 'bold' },
        type === 'subtitle' && { fontSize: 20, fontWeight: 'bold' },
        type === 'link' && { textDecorationLine: 'underline', color: '#007AFF' },
      ]}
      {...rest}
    />
  );
}