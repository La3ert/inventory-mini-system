import React, { useState, useEffect } from 'react';
import { Input, message } from 'antd';
import styles from './InlineQuantityEditor.module.scss';

const InlineQuantityEditor = ({ initialQuantity, onSave }) => {
    const [value, setValue] = useState(initialQuantity);

    useEffect(() => {
        setValue(initialQuantity);
    }, [initialQuantity]);

    const handleChange = (e) => {
        setValue(e.target.value);
    };

    const handleSave = (e) => {
        const numericValue = Number(value);

        if (numericValue < 0) {
            message.error('Validation Error: Quantity cannot be lower than 0.');
            setValue(initialQuantity);
            return;
        }

        if (numericValue !== initialQuantity) {
            onSave(numericValue);
        }

        if (e && e.type === 'keydown') {
            e.target.blur();
        }
    };

    return (
        <Input
            type="number"
            value={value}
            onChange={handleChange}
            onBlur={handleSave}
            onPressEnter={handleSave}
            className={styles['quantity-editor']}
            size="small"
            min={0}
        />
    );
};

export default InlineQuantityEditor;