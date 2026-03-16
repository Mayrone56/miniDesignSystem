import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'primary', disabled = false, onClick, ...props }) => {
    const className = `${styles.button} ${styles[variant]} ${disabled ? styles.disabled : ''}`;

    return (
        <button
            className={className}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;