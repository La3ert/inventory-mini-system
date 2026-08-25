import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber } from 'antd';
import styles from './ProductModal.module.scss';

const ProductModal = ({ isOpen, onClose, onSubmit, initialValues }) => {
    const [form] = Form.useForm();

    const isEditing = !!initialValues;

    useEffect(() => {
        if (isOpen) {
            if (isEditing) {
                form.setFieldsValue(initialValues);
            } else {
                form.resetFields();
            }
        }
    }, [isOpen, initialValues, form, isEditing]);

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            await onSubmit(values);
        } catch (errorInfo) {
            console.log('Validation Failed:', errorInfo);
        }
    };

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            title={isEditing ? "Edit Product" : "Add New Product"}
            open={isOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            okText={isEditing ? "Save Changes" : "Add Product"}
            cancelText="Cancel"
        >
            <Form
                form={form}
                layout="vertical"
                name="productForm"
                className={styles['product-form']}
            >
                <Form.Item
                    name="name"
                    label="Product Name"
                    rules={[{ required: true, message: 'Name is required' }]}
                >
                    <Input placeholder="Enter product name" />
                </Form.Item>

                <Form.Item name="description" label="Description">
                    <Input.TextArea placeholder="Enter product description" rows={3} />
                </Form.Item>

                <Form.Item
                    name="quantity"
                    label="Quantity"
                    rules={[
                        { required: true, message: 'Quantity is required' },
                        { type: 'number', min: 0, message: 'Quantity cannot be lower than 0' }
                    ]}
                >
                    <InputNumber
                        className={styles['product-form__number-input']}
                        placeholder="Enter quantity"
                    />
                </Form.Item>

                <Form.Item
                    name="price"
                    label="Price"
                    rules={[
                        { required: true, message: 'Price is required' },
                        { type: 'number', min: 0.01, message: 'Price must be greater than 0' }
                    ]}
                >
                    <InputNumber
                        className={styles['product-form__number-input']}
                        placeholder="Enter price"
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ProductModal;