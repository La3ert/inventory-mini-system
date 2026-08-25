import { Button, Typography } from 'antd';
import styles from './DashboardHeader.module.scss';

const { Title } = Typography;

const DashboardHeader = ({ onAddClick }) => {
    return (
        <div className={styles['dashboard-header']}>
            <Title level={2} className={styles['dashboard-header__title']}>
                Inventory Dashboard
            </Title>
            <Button type="primary" size="large" onClick={onAddClick}>
                + Add New Product
            </Button>
        </div>
    );
};

export default DashboardHeader;