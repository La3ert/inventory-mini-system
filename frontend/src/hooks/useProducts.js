import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { productsApi } from '../api/productsApi';

export const useProducts = () => {
    const [products, setProducts] = useState([]);

    const fetchProducts = useCallback(async () => {
        try {
            const data = await productsApi.getAll();
            setProducts(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching products:', error);
            message.error('Failed to load products.');
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const addProduct = async (values) => {
        await productsApi.create(values);
        await fetchProducts();
    };

    const updateProduct = async (id, values) => {
        await productsApi.update(id, values);
        await fetchProducts();
    };

    const deleteProduct = async (id) => {
        try {
            await productsApi.delete(id);
            message.success('Product deleted successfully!');
            await fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            message.error('Failed to delete product.');
        }
    };

    const updateQuantity = async (id, newQuantity) => {
        try {
            await updateProduct(id, { quantity: newQuantity });
            message.success('Quantity updated!');
        } catch (error) {
            console.error('Error updating quantity:', error);
            message.error('Failed to update quantity.');
        }
    };

    return {
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        updateQuantity
    };
};