import React from 'react';
import styles from './Checkbox.module.css';

const Checkbox = ({ label, checked, onChange, ...props }) => {
    return (
        <label className={styles.checkboxLabel}>
            <input
                type="checkbox"
                className={styles.checkbox}
                checked={checked}
                onChange={onChange}
                {...props}
            />
            <span className={styles.checkmark}></span>
            {label}
        </label>
    );
};

export default Checkbox;