import React, { useState } from 'react';
import Tabs from '../components/Tabs';
import Colors from '../components/Colors';
import Typography from '../components/Typography';
import Spacing from '../components/Spacing';
import Grids from '../components/Grids';
import Components from '../components/Components';
import styles from '../styles/Home.module.css';

const tabs = [
  { id: 'colors', label: 'Colors' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'grids', label: 'Grids' },
  { id: 'components', label: 'Components' }
];

function Index() {
  const [activeTab, setActiveTab] = useState('colors');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'colors':
        return <Colors />;
      case 'typography':
        return <Typography />;
      case 'spacing':
        return <Spacing />;
      case 'grids':
        return <Grids />;
      case 'components':
        return <Components />;
      default:
        return <Colors />;
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Design System</h1>
      <p className={styles.subtitle}>
        A comprehensive design system for consistent, accessible, and maintainable user interfaces.
      </p>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className={styles.tabContent}>
        {renderActiveTab()}
      </div>
    </div>
  );
}

export default Index;
