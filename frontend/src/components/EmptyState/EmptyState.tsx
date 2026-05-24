import React from 'react';
import { Text, Stack } from '@fluentui/react';
import type { IStackTokens } from '@fluentui/react';

export interface EmptyStateProps {
  message: string;
}

const stackTokens: IStackTokens = { childrenGap: 10 };

export const EmptyState: React.FC<EmptyStateProps> = ({ message }) => {
  return (
    <Stack tokens={stackTokens} horizontalAlign="center" verticalAlign="center" styles={{ root: { padding: 40 } }}>
      <Text variant="large">{message}</Text>
    </Stack>
  );
};
