import React from 'react';
import Card from './Card';
import styles from './Typography.module.css';

const Typography = () => {
    return (
        <div className={styles.typography}>
            <h2 className={styles.sectionTitle}>Typography Scale</h2>
            <p className={styles.description}>
                Our typography system provides a clear hierarchy and consistent reading experience
                across all platforms and devices.
            </p>

            <Card title="Headings">
                <div className={styles.typeExamples}>
                    <div className={styles.typeExample}>
                        <h1 className={styles.h1}>Heading 1 - 2.5rem (40px)</h1>
                        <p className={styles.typeInfo}>Font: Roboto Bold 700, Line Height: 1.2</p>
                    </div>

                    <div className={styles.typeExample}>
                        <h2 className={styles.h2}>Heading 2 - 2rem (32px)</h2>
                        <p className={styles.typeInfo}>Font: Roboto Bold 700, Line Height: 1.2</p>
                    </div>

                    <div className={styles.typeExample}>
                        <h3 className={styles.h3}>Heading 3 - 1.5rem (24px)</h3>
                        <p className={styles.typeInfo}>Font: Roboto Bold 700, Line Height: 1.2</p>
                    </div>
                </div>
            </Card>

            <Card title="Body Text">
                <div className={styles.typeExamples}>
                    <div className={styles.typeExample}>
                        <p className={styles.body}>
                            Body text - 1rem (16px). This is the standard body text used throughout the interface.
                            It provides optimal readability and works well for most content.
                        </p>
                        <p className={styles.typeInfo}>Font: Roboto Regular 400, Line Height: 1.5</p>
                    </div>

                    <div className={styles.typeExample}>
                        <p className={styles.bodySmall}>
                            Small body text - 0.875rem (14px). Used for secondary information,
                            captions, and less important content.
                        </p>
                        <p className={styles.typeInfo}>Font: Roboto Regular 400, Line Height: 1.5</p>
                    </div>
                </div>
            </Card>

            <Card title="Typography Guidelines">
                <div className={styles.guidelines}>
                    <h3>Hierarchy</h3>
                    <p>Use headings to create clear content hierarchy. H1 for page titles, H2 for sections, H3 for subsections.</p>

                    <h3>Readability</h3>
                    <p>Maintain adequate line height (1.5) and contrast ratios for optimal readability.</p>

                    <h3>Consistency</h3>
                    <p>Use the predefined font sizes and weights. Avoid creating custom text styles.</p>

                    <h3>Accessibility</h3>
                    <p>Ensure text meets WCAG AA contrast requirements (4.5:1 for normal text, 3:1 for large text).</p>
                </div>
            </Card>
        </div>
    );
};

export default Typography;