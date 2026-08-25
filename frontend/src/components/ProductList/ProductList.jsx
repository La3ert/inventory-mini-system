import ProductCard from '../ProductCard/ProductCard.jsx';
import styles from './ProductList.module.scss';

const ProductList = ({ products, onEdit, onDelete, onQuantityUpdate }) => {
    if (products.length === 0) {
        return (
            <p className={styles['product-list__empty-message']}>
                Products not found
            </p>
        );
    }

    return (
        <div className={styles['product-list__grid']}>
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onQuantityUpdate={onQuantityUpdate}
                />
            ))}
        </div>
    );
};

export default ProductList;