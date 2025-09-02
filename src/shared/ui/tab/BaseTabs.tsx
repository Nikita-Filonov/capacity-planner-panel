import { FC, ReactNode, useMemo, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { BaseTabPanel } from './BaseTabPanel';

type Tab = {
  label: string;
  content: ReactNode;
};

type InternalTab = { value: number } & Tab;

type BaseTabsProps = {
  tabs: Tab[];
};

export const BaseTabs: FC<BaseTabsProps> = ({ tabs }) => {
  const [value, setValue] = useState(0);

  const internalTabs = useMemo<InternalTab[]>(
    () => tabs.map((tab, index) => ({ ...tab, value: index })),
    [tabs],
  );

  const onValue = (_: React.SyntheticEvent, newValue: number) =>
    setValue(newValue);

  return (
    <Box sx={{ height: '100%', display: 'flex', flexGrow: 1 }}>
      <Box sx={{ borderRight: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={onValue} orientation={'vertical'}>
          {internalTabs.map((tab, index) => (
            <Tab key={index} label={tab.label} value={tab.value} />
          ))}
        </Tabs>
      </Box>
      <Box sx={{ pl: 2, flex: 1, minWidth: 0 }}>
        {internalTabs.map((tab, index) => (
          <BaseTabPanel key={index} selected={tab.value === value}>
            {tab.content}
          </BaseTabPanel>
        ))}
      </Box>
    </Box>
  );
};
