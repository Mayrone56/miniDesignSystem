import React from 'react';
import styles from './Input.module.css';

const Input = ({ type = 'text', placeholder, value, onChange, error, ...props }) => {
    return (
        <div className={styles.inputWrapper}>
            <input
                type={type}
                className={`${styles.input} ${error ? styles.error : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                {...props}
            />
            {error && <span className={styles.errorMessage}>{error}</span>}
        </div>
    );
};

export default Input;