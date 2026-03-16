import React, { useState } from 'react';
import Button from './Button';
import Card from './Card';
import Input from './Input';
import Checkbox from './Checkbox';
import Radio from './Radio';
import Modal from './Modal';
import styles from './Components.module.css';

const Components = () => {
    const [inputValue, setInputValue] = useState('');
    const [emailValue, setEmailValue] = useState('');
    const [checkboxChecked, setCheckboxChecked] = useState(false);
    const [radioValue, setRadioValue] = useState('option1');
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className={styles.components}>
            <h2 className={styles.sectionTitle}>Component Library</h2>
            <p className={styles.description}>
                Our component library provides reusable, accessible UI elements that ensure
                consistency and maintainability across all applications.
            </p>

            <Card title="Buttons">
                <div className={styles.componentShowcase}>
                    <div className={styles.componentExample}>
                        <Button variant="primary" onClick={() => alert('Primary button clicked!')}>
                            Primary Button
                        </Button>
                        <p className={styles.componentDescription}>
                            Primary buttons for main actions and CTAs. Uses primary color with hover state.
                        </p>
                    </div>

                    <div className={styles.componentExample}>
                        <Button variant="secondary" onClick={() => alert('Secondary button clicked!')}>
                            Secondary Button
                        </Button>
                        <p className={styles.componentDescription}>
                            Secondary buttons for less important actions. Uses secondary color scheme.
                        </p>
                    </div>

                    <div className={styles.componentExample}>
                        <Button disabled>Disabled Button</Button>
                        <p className={styles.componentDescription}>
                            Disabled state for buttons that are not interactive. Reduced opacity and no hover.
                        </p>
                    </div>
                </div>
            </Card>

            <Card title="Form Elements">
                <div className={styles.componentShowcase}>
                    <div className={styles.componentExample}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Text Input</label>
                            <Input
                                type="text"
                                placeholder="Enter your name"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />
                        </div>
                        <p className={styles.componentDescription}>
                            Standard text input with focus states and placeholder text.
                        </p>
                    </div>

                    <div className={styles.componentExample}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Email Input</label>
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                value={emailValue}
                                onChange={(e) => setEmailValue(e.target.value)}
                                error={emailValue && !emailValue.includes('@') ? 'Invalid email format' : ''}
                            />
                        </div>
                        <p className={styles.componentDescription}>
                            Email input with validation and error state display.
                        </p>
                    </div>

                    <div className={styles.componentExample}>
                        <div className={styles.formGroup}>
                            <Checkbox
                                label="Accept terms and conditions"
                                checked={checkboxChecked}
                                onChange={(e) => setCheckboxChecked(e.target.checked)}
                            />
                        </div>
                        <p className={styles.componentDescription}>
                            Checkbox for boolean selections with custom styling.
                        </p>
                    </div>

                    <div className={styles.componentExample}>
                        <div className={styles.formGroup}>
                            <div className={styles.radioGroup}>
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
                        </div>
                        <p className={styles.componentDescription}>
                            Radio buttons for single selection from multiple options.
                        </p>
                    </div>
                </div>
            </Card>

            <Card title="Layout Components">
                <div className={styles.componentShowcase}>
                    <div className={styles.componentExample}>
                        <Card title="Sample Card">
                            <p>This is a card component with a title and content area.</p>
                            <p>Cards provide structured content containers with consistent styling.</p>
                        </Card>
                        <p className={styles.componentDescription}>
                            Cards for grouping related content with optional titles and consistent padding.
                        </p>
                    </div>

                    <div className={styles.componentExample}>
                        <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                        <Modal
                            isOpen={isModalOpen}
                            onClose={() => setIsModalOpen(false)}
                            title="Sample Modal"
                        >
                            <p>This is a modal dialog component.</p>
                            <p>Modals overlay content and can contain any content.</p>
                            <Button onClick={() => setIsModalOpen(false)}>Close</Button>
                        </Modal>
                        <p className={styles.componentDescription}>
                            Modal dialogs for focused interactions and important messages.
                        </p>
                    </div>
                </div>
            </Card>

            <Card title="Component Guidelines">
                <div className={styles.guidelines}>
                    <h3>Consistency</h3>
                    <p>Use components from this library instead of creating custom elements.</p>

                    <h3>Accessibility</h3>
                    <p>All components include proper ARIA attributes and keyboard navigation.</p>

                    <h3>Props API</h3>
                    <p>Components accept standard HTML attributes and custom props for styling variants.</p>

                    <h3>State Management</h3>
                    <p>Components manage their own internal state but accept external control when needed.</p>
                </div>
            </Card>
        </div>
    );
};

export default Components;