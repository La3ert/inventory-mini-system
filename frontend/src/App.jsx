import { useState } from 'react';
import { message } from 'antd';
import DashboardHeader from './components/DashboardHeader/DashboardHeader.jsx';
import ProductList from './components/ProductList/ProductList.jsx';
import ProductModal from "./components/ProductModal/ProductModal.jsx";
import { useProducts } from './hooks/useProducts';
import styles from './App.module.scss';

function App() {
    const { products, addProduct, updateProduct, deleteProduct, updateQuantity } = useProducts();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const openAddModal = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleModalSubmit = async (values) => {
        try {
            if (editingProduct) {
                await updateProduct(editingProduct.id, values);
                message.success('Product updated successfully!');
            } else {
                await addProduct(values);
                message.success('Product added successfully!');
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error(error);
            message.error('Something went wrong with saving the product.');
        }
    };

    return (
        <div className={styles['app-container']}>
            <DashboardHeader onAddClick={openAddModal} />

            <ProductList
                products={products}
                onEdit={openEditModal}
                onDelete={deleteProduct}
                onQuantityUpdate={updateQuantity}
            />

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleModalSubmit}
                initialValues={editingProduct}
            />
        </div>
    );
}

export default App;