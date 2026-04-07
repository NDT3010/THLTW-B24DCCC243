import { Table, Card, Row, Col, Statistic, Button, Space } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';

export default function AdminPage() {
  const columns = [
    { title: 'Tên địa điểm', dataIndex: 'name', key: 'name' },
    { title: 'Loại hình', dataIndex: 'type', key: 'type' },
    { title: 'Giá tham khảo (VNĐ)', dataIndex: 'price', key: 'price', render: (val: number) => val.toLocaleString() },
    { title: 'Đánh giá', dataIndex: 'rating', key: 'rating' },
    {
      title: 'Hành động',
      key: 'action',
      render: () => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} size="small" />
          <Button danger icon={<DeleteOutlined />} size="small" />
        </Space>
      ),
    },
  ];

  const data = [
    { key: '1', name: 'Vịnh Hạ Long', type: 'Biển', price: 1500000, rating: 5 },
    { key: '2', name: 'Sapa', type: 'Núi', price: 1200000, rating: 4.5 },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={12} sm={8}><Card><Statistic title="Tổng lịch trình tạo ra" value={112} /></Card></Col>
        <Col xs={12} sm={8}><Card><Statistic title="Địa điểm phổ biến nhất" value="Đà Nẵng" /></Card></Col>
        <Col xs={24} sm={8}><Card><Statistic title="Tổng ngân sách người dùng" value={45000000} suffix="VNĐ" /></Card></Col>
      </Row>

      <Card title="Quản lý điểm đến" extra={<Button type="primary" icon={<PlusOutlined />}>Thêm điểm đến</Button>}>
        <Table columns={columns} dataSource={data} scroll={{ x: 'max-content' }} />
      </Card>
    </div>
  );
}