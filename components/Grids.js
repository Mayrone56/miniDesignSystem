import React from 'react';
import Card from './Card';
import styles from './Grids.module.css';

const Grids = () => {
    return (
        <div className={styles.grids}>
            <h2 className={styles.sectionTitle}>Grid System</h2>
            <p className={styles.description}>
                Our responsive grid system provides structure and consistency across all layouts.
                It uses CSS Grid and Flexbox for flexible, maintainable layouts.
            </p>

            <Card title="12-Column Grid">
                <div className={styles.gridDemo}>
                    <div className={styles.gridContainer}>
                        {Array.from({ length: 12 }, (_, i) => (
                            <div key={i} className={styles.gridColumn}>
                                <div className={styles.columnContent}>{i + 1}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className={styles.gridDescription}>
                    The 12-column grid provides flexibility for various layout needs.
                    Columns automatically adjust based on available space.
                </p>
            </Card>

            <Card title="Responsive Breakpoints">
                <div className={styles.breakpoints}>
                    <div className={styles.breakpoint}>
                        <h4>Mobile</h4>
                        {/* <p> 768px </p> */}
                        <p>Single column, stacked layout</p>
                    </div>
                    <div className={styles.breakpoint}>
                        <h4>Tablet</h4>
                        <p>768px - 1024px</p>
                        <p>2-3 columns, tablet-optimized</p>
                    </div>
                    <div className={styles.breakpoint}>
                        <h4>Desktop</h4>
                        <p>1024px</p>
                        <p>Full 12-column grid</p>
                    </div>
                </div>
            </Card>

            <Card title="Grid Examples">
                <div className={styles.gridExamples}>
                    <div className={styles.example}>
                        <h4>Equal Columns</h4>
                        <div className={styles.equalGrid}>
                            <div className={styles.gridItem}>1/3</div>
                            <div className={styles.gridItem}>1/3</div>
                            <div className={styles.gridItem}>1/3</div>
                        </div>
                    </div>

                    <div className={styles.example}>
                        <h4>Unequal Columns</h4>
                        <div className={styles.unequalGrid}>
                            <div className={styles.gridItem}>2/3</div>
                            <div className={styles.gridItem}>1/3</div>
                        </div>
                    </div>

                    <div className={styles.example}>
                        <h4>Auto-fit Grid</h4>
                        <div className={styles.autoGrid}>
                            <div className={styles.gridItem}>Auto</div>
                            <div className={styles.gridItem}>Auto</div>
                            <div className={styles.gridItem}>Auto</div>
                            <div className={styles.gridItem}>Auto</div>
                            <div className={styles.gridItem}>Auto</div>
                        </div>
                    </div>
                </div>
            </Card>

            <Card title="Grid Guidelines">
                <div className={styles.guidelines}>
                    <h3>Container</h3>
                    <p>Use max-width containers (800px, 1200px) with auto margins for centering.</p>

                    <h3>Gutters</h3>
                    <p>Maintain consistent spacing between grid items using gap property.</p>

                    <h3>Responsive</h3>
                    <p>Use media queries and grid-template-columns to adapt layouts for different screen sizes.</p>

                    <h3>Nesting</h3>
                    <p>Grids can be nested, but avoid excessive nesting (max 3 levels deep).</p>
                </div>
            </Card>
        </div>
    );
};

export default Grids;