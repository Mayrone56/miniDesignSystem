import React from 'react';
import Card from './Card';
import styles from './Spacing.module.css';

const Spacing = () => {
    const spacingTokens = [
        { name: 'Small', value: '0.5rem', pixels: '8px', description: 'Tight spacing for compact layouts' },
        { name: 'Medium', value: '1rem', pixels: '16px', description: 'Standard spacing for most elements' },
        { name: 'Large', value: '1.5rem', pixels: '24px', description: 'Generous spacing for breathing room' },
        { name: 'Extra Large', value: '2rem', pixels: '32px', description: 'Large spacing for major sections' }
    ];

    return (
        <div className={styles.spacing}>
            <h2 className={styles.sectionTitle}>Spacing Scale</h2>
            <p className={styles.description}>
                Our spacing system creates visual rhythm and hierarchy throughout the interface.
                Consistent spacing improves usability and creates a more polished experience.
            </p>

            <Card title="Spacing Tokens">
                <div className={styles.spacingGrid}>
                    {spacingTokens.map((space) => (
                        <div key={space.name} className={styles.spacingItem}>
                            <div className={styles.spacingVisual}>
                                <div
                                    className={styles.spacingBox}
                                    style={{ width: space.pixels, height: space.pixels }}
                                ></div>
                            </div>
                            <div className={styles.spacingInfo}>
                                <h4 className={styles.spacingName}>{space.name}</h4>
                                <code className={styles.spacingValue}>{space.value} ({space.pixels})</code>
                                <p className={styles.spacingDescription}>{space.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <Card title="Spacing Examples">
                <div className={styles.examples}>
                    <div className={styles.example}>
                        <h4>Button Padding</h4>
                        <div className={styles.buttonExample}>
                            <button className={styles.demoButton}>Button</button>
                        </div>
                        <p>Uses medium spacing for horizontal padding and medium for vertical padding.</p>
                    </div>

                    <div className={styles.example}>
                        <h4>Card Layout</h4>
                        <div className={styles.cardExample}>
                            <div className={styles.demoCard}>
                                <h5>Card Title</h5>
                                <p>Card content with proper spacing.</p>
                            </div>
                        </div>
                        <p>Uses large padding inside cards and medium margins between elements.</p>
                    </div>

                    <div className={styles.example}>
                        <h4>Form Layout</h4>
                        <div className={styles.formExample}>
                            <input className={styles.demoInput} placeholder="Input field" />
                            <input className={styles.demoInput} placeholder="Another field" />
                        </div>
                        <p>Uses medium spacing between form elements.</p>
                    </div>
                </div>
            </Card>

            <Card title="Spacing Guidelines">
                <div className={styles.guidelines}>
                    <h3>Consistency</h3>
                    <p>Always use the predefined spacing tokens instead of arbitrary values.</p>

                    <h3>Hierarchy</h3>
                    <p>Use larger spacing for more important layout divisions and smaller spacing for details.</p>

                    <h3>Responsive</h3>
                    <p>Spacing tokens scale with rem units, ensuring consistent proportions across devices.</p>

                    <h3>Touch Targets</h3>
                    <p>Ensure interactive elements have adequate spacing (minimum 44px touch targets).</p>
                </div>
            </Card>
        </div>
    );
};

export default Spacing;