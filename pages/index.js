import React, { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import Checkbox from '../components/Checkbox';
import Radio from '../components/Radio';
import Modal from '../components/Modal';
import styles from '../styles/Home.module.css';

function Index() {
  const [inputValue, setInputValue] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mini Design System Dashboard</h1>

      <Card title="Buttons">
        <Button variant="primary" onClick={() => alert('Primary button clicked!')}>
          Primary Button
        </Button>
        <Button variant="secondary" onClick={() => alert('Secondary button clicked!')}>
          Secondary Button
        </Button>
        <Button disabled>Disabled Button</Button>
      </Card>

      <Card title="Inputs">
        <Input
          type="text"
          placeholder="Enter your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Input
          type="email"
          placeholder="Enter your email"
          value={emailValue}
          onChange={(e) => setEmailValue(e.target.value)}
          error={emailValue && !emailValue.includes('@') ? 'Invalid email' : ''}
        />
      </Card>

      <Card title="Checkboxes and Radios">
        <Checkbox
          label="Accept terms and conditions"
          checked={checkboxChecked}
          onChange={(e) => setCheckboxChecked(e.target.checked)}
        />
        <div>
          <Radio
            name="options"
            value="option1"
            label="Option 1"
            checked={radioValue === 'option1'}
            onChange={(e) => setRadioValue(e.target.value)}
          />
          <Radio
            name="options"
            value="option2"
            label="Option 2"
            checked={radioValue === 'option2'}
            onChange={(e) => setRadioValue(e.target.value)}
          />
        </div>
      </Card>

      <Card title="Modal">
        <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
        >
          <p>This is a modal dialog. You can put any content here.</p>
          <Button onClick={() => setIsModalOpen(false)}>Close</Button>
        </Modal>
      </Card>
    </div>
  );
}

export default Index;
