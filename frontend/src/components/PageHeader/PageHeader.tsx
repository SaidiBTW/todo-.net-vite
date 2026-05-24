import React from 'react';
import { Text, Stack } from '@fluentui/react';
import type { IStackTokens } from '@fluentui/react';

export interface PageHeaderProps {
  title: string;
}

const stackTokens: IStackTokens = { childrenGap: 20 };

export const PageHeader: React.FC<PageHeaderProps> = ({ title }) => {
  return (
    <Stack tokens={stackTokens} horizontal verticalAlign="center">
      <Text variant="xxLarge" block>
        {title}
      </Text>
    </Stack>
  );
};
