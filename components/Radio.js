import React from 'react';
import styles from './Radio.module.css';

const Radio = ({ label, name, value, checked, onChange, ...props }) => {
    return (
        <label className={styles.radioLabel}>
            <input
                type="radio"
                name={name}
                value={value}
                className={styles.radio}
                checked={checked}
                onChange={onChange}
                {...props}
            />
            <span className={styles.checkmark}></span>
            {label}
        </label>
    );
};

export default Radio;