import { Card, Button, Tag } from 'antd';
import InlineQuantityEditor from '../InlineQuantityEditor/InlineQuantityEditor.jsx';
import styles from './ProductCard.module.scss';

const ProductCard = ({ product, onEdit, onDelete, onQuantityUpdate }) => {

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
        <Card
            hoverable
            title={<span className={styles['product-card__title']}>{product.name}</span>}
            extra={getStatusTag(product.status)}
            actions={[
                <Button type="link" onClick={() => onEdit(product)}>
                    Edit
                </Button>,
                <Button type="link" danger onClick={() => onDelete(product.id)}>
                    Delete
                </Button>
            ]}
            styles={{ body: { padding: '20px' } }}
        >
            <div className={styles['product-card__description-block']}>
                <strong className={styles['product-card__label']}>Description:</strong> <br />
                {product.description || <span className={styles['product-card__empty-desc']}>No description</span>}
            </div>

            <div className={`${styles['product-card__row']} ${styles['product-card__row--spaced']}`}>
                <strong className={styles['product-card__label']}>Quantity:</strong>
                <InlineQuantityEditor
                    initialQuantity={product.quantity}
                    onSave={(newQuantity) => onQuantityUpdate(product.id, newQuantity)}
                />
            </div>

            <div className={styles['product-card__row']}>
                <strong className={styles['product-card__label']}>Price:</strong>
                <span className={styles['product-card__price-value']}>${product.price}</span>
            </div>
        </Card>
    );
};

export default ProductCard;