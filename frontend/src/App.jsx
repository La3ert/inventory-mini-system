import { useEffect, useState } from 'react';
import { Modal, Form, Input, InputNumber, Button, message, Card, Tag, Typography } from 'antd';
import InlineQuantityEditor from "./components/InlineQuantityEditor.jsx";

const { Title } = Typography;

function App() {
    const [products, setProducts] = useState([]);

    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [addForm] = Form.useForm();

    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [editingProductId, setEditingProductId] = useState(null);
    const [editForm] = Form.useForm();

    const fetchProducts = async () => {
        try {
            const response = await fetch(`http://localhost:4000/products`);
            const data = await response.json();

            if (Array.isArray(data)) {
                setProducts(data);
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const showAddModal = () => setIsAddModalVisible(true);

    const handleAddCancel = () => {
        setIsAddModalVisible(false);
        addForm.resetFields();
    };

    const handleAddProduct = async () => {
        try {
            const values = await addForm.validateFields();

            if (values.price <= 0) {
                message.error('Validation Error: Price must be greater than 0.');
                return;
            }
            if (values.quantity < 0) {
                message.error('Validation Error: Quantity cannot be lower than 0.');
                return;
            }

            await fetch('http://localhost:4000/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            });

            message.success('Product added successfully!');
            setIsAddModalVisible(false);
            addForm.resetFields();
            fetchProducts();

        } catch (errorInfo) {
            message.error('Please fill in all required fields.');
        }
    };

    const showEditModal = (product) => {
        setEditingProductId(product.id);
        editForm.setFieldsValue({
            name: product.name,
            description: product.description,
            quantity: product.quantity,
            price: product.price
        });
        setIsEditModalVisible(true);
    };

    const handleEditCancel = () => {
        setIsEditModalVisible(false);
        setEditingProductId(null);
        editForm.resetFields();
    };

    const handleUpdateProduct = async () => {
        try {
            const values = await editForm.validateFields();

            if (values.price <= 0) {
                message.error('Validation Error: Price must be greater than 0.');
                return;
            }
            if (values.quantity < 0) {
                message.error('Validation Error: Quantity cannot be lower than 0.');
                return;
            }

            await fetch(`http://localhost:4000/products/${editingProductId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            });

            message.success('Product updated successfully!');
            setIsEditModalVisible(false);
            setEditingProductId(null);
            editForm.resetFields();
            fetchProducts();

        } catch (errorInfo) {
            message.error('Please fill in all required fields.');
        }
    };

    const handleInlineQuantityUpdate = async (productId, newQuantity) => {
        try {
            await fetch(`http://localhost:4000/products/${productId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity: newQuantity })
            });

            message.success('Quantity updated!');
            fetchProducts();
        } catch (error) {
            console.error('Error updating quantity:', error);
            message.error('Failed to update quantity.');
        }
    };

    const handleDeleteProduct = async (id) => {
        try {
            await fetch(`http://localhost:4000/products/${id}`, {
                method: 'DELETE'
            });
            message.success('Product deleted successfully!');
            fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            message.error('Failed to delete product.');
        }
    };

    // Helper function to format the raw status string into attractive Ant Design Tags
    const getStatusTag = (status) => {
        switch (status) {
            case 'in_stock':
                return <Tag color="success">In Stock</Tag>;
            case 'low_stock':
                return <Tag color="warning">Low Stock</Tag>;
            case 'out_of_stock':
                return <Tag color="error">Out of Stock</Tag>;
            default:
                return <Tag color="default">{status}</Tag>;
        }
    };

    return (
        <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <Title level={2} style={{ margin: 0 }}>Inventory Dashboard</Title>
                <Button type="primary" size="large" onClick={showAddModal}>
                    + Add New Product
                </Button>
            </div>

            {products.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>Products not found</p>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '24px'
                }}>
                    {products.map(product => (
                        <Card
                            key={product.id}
                            hoverable
                            title={<span style={{ color: '#1890ff' }}>{product.name}</span>}
                            extra={getStatusTag(product.status)}
                            actions={[
                                <Button type="link" onClick={() => showEditModal(product)}>
                                    Edit
                                </Button>,
                                <Button type="link" danger onClick={() => handleDeleteProduct(product.id)}>
                                    Delete
                                </Button>
                            ]}
                            styles={{ body: { padding: '20px' } }}
                        >
                            <div style={{ marginBottom: '16px', color: '#555' }}>
                                <strong>Description:</strong> <br />
                                {product.description || <span style={{ color: '#ccc', fontStyle: 'italic' }}>No description</span>}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                                <strong style={{ width: '80px' }}>Quantity:</strong>
                                <InlineQuantityEditor
                                    initialQuantity={product.quantity}
                                    onSave={(newQuantity) => handleInlineQuantityUpdate(product.id, newQuantity)}
                                />
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <strong style={{ width: '80px' }}>Price:</strong>
                                <span style={{ fontSize: '16px', fontWeight: 'bold' }}>${product.price}</span>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <div className={'modal-container__add'}>
                <Modal
                    title="Add New Product"
                    open={isAddModalVisible}
                    onOk={handleAddProduct}
                    onCancel={handleAddCancel}
                    okText="Add Product"
                    cancelText="Cancel"
                >
                    <Form form={addForm} layout="vertical" name="addProductForm">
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
                            rules={[{ required: true, message: 'Quantity is required' }]}
                        >
                            <InputNumber style={{ width: '100%' }} placeholder="Enter quantity" type="number" />
                        </Form.Item>

                        <Form.Item
                            name="price"
                            label="Price"
                            rules={[{ required: true, message: 'Price is required' }]}
                        >
                            <InputNumber style={{ width: '100%' }} placeholder="Enter price" type="number" />
                        </Form.Item>
                    </Form>
                </Modal>
            </div>

            <div className={'modal-container__edit'}>
                <Modal
                    title="Edit Product"
                    open={isEditModalVisible}
                    onOk={handleUpdateProduct}
                    onCancel={handleEditCancel}
                    okText="Save Changes"
                    cancelText="Cancel"
                >
                    <Form form={editForm} layout="vertical" name="editProductForm">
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
                            rules={[{ required: true, message: 'Quantity is required' }]}
                        >
                            <InputNumber style={{ width: '100%' }} placeholder="Enter quantity" type="number" />
                        </Form.Item>

                        <Form.Item
                            name="price"
                            label="Price"
                            rules={[{ required: true, message: 'Price is required' }]}
                        >
                            <InputNumber style={{ width: '100%' }} placeholder="Enter price" type="number" />
                        </Form.Item>
                    </Form>
                </Modal>
            </div>
        </div>
    );
}

export default App;