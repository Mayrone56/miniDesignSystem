import React from 'react';
import Card from './Card';
import styles from './Colors.module.css';

const Colors = () => {
    const colorTokens = [
        { name: 'Primary', value: '#9794F2', description: 'Main brand color for primary actions' },
        { name: 'Primary Hover', value: '#6B68C7', description: 'Darker shade for primary hover states' },
        { name: 'Secondary', value: '#32738C', description: 'Secondary brand color for less important actions' },
        { name: 'Secondary Hover', value: '#F2935C', description: 'Hover state for secondary elements' },
        { name: 'Neutral', value: '#F27052', description: 'Neutral color for backgrounds and borders' },
        { name: 'Neutral Dark', value: '#1A1A26', description: 'Dark neutral for text and strong borders' },
        { name: 'Error', value: '#dc3545', description: 'Color for error states and validation messages' },
        { name: 'Success', value: '#28a745', description: 'Color for success states and confirmations' },
        { name: 'Background', value: '#ffffff', description: 'Main background color' },
        { name: 'Text', value: '#1A1A26', description: 'Primary text color' }
    ];

    return (
        <div className={styles.colors}>
            <h2 className={styles.sectionTitle}>Color Palette</h2>
            <p className={styles.description}>
                Our color system uses a carefully selected palette that ensures accessibility,
                consistency, and brand recognition across all interfaces.
            </p>

            <div className={styles.colorGrid}>
                {colorTokens.map((color) => (
                    <Card key={color.name} title={color.name}>
                        <div className={styles.colorSwatch}>
                            <div
                                className={styles.colorBox}
                                style={{ backgroundColor: color.value }}
                            ></div>
                            <div className={styles.colorInfo}>
                                <code className={styles.colorValue}>{color.value}</code>
                                <p className={styles.colorDescription}>{color.description}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <Card title="Usage Guidelines">
                <div className={styles.guidelines}>
                    <h3>Primary Colors</h3>
                    <p>Use for primary actions, CTAs, and important interactive elements.</p>

                    <h3>Secondary Colors</h3>
                    <p>Use for secondary actions and less prominent interactive elements.</p>

                    <h3>Neutral Colors</h3>
                    <p>Use for backgrounds, borders, and text hierarchy.</p>

                    <h3>Semantic Colors</h3>
                    <p>Use error for validation messages and success for confirmations.</p>
                </div>
            </Card>
        </div>
    );
};

export default Colors;