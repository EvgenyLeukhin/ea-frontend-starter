import React from 'react';

// mui
import { Box, Tab } from '@mui/material';
import { TabContext, TabList, TabPanel } from '@mui/lab';

// styles
import cn from 'classnames';
import styles from './TabsMui.module.scss';

interface TProps {
  tabs: {
    label: string;
    content: React.ReactNode;
  }[];
  contentClassName?: string;
}

const TabsMui: React.FC<TProps> = ({ tabs, contentClassName }) => {
  const [activeTab, setActiveTab] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const currentTab = tabs[activeTab];

  return (
    <TabContext value={activeTab}>
      <Box className={styles.TabsMui} component='div'>
        {/* tabs */}
        <Box className={styles.TabsMui__tabs} component='div'>
          <TabList aria-label='custom mui tabs' onChange={handleChange}>
            {tabs.map((item, index) => (
              <Tab key={item.label} label={item.label} value={index} />
            ))}
          </TabList>
        </Box>

        {/* content */}
        <Box
          component='div'
          className={cn(styles.TabsMui__content, contentClassName)}
        >
          {currentTab && (
            <TabPanel value={activeTab}>{currentTab.content}</TabPanel>
          )}
        </Box>
      </Box>
    </TabContext>
  );
};

export default TabsMui;
