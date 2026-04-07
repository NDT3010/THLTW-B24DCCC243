import { Card, Row, Col, Select, Rate, Typography, Tag } from 'antd';
import { useState } from 'react';

const { Title } = Typography;
const { Option } = Select;

// Mock data
const mockDestinations = [
  { id: 1, name: 'Vịnh Hạ Long', type: 'Biển', price: 1500000, rating: 5, image: 'https://placehold.co/300x200?text=Ha+Long' },
  { id: 2, name: 'Sapa', type: 'Núi', price: 1200000, rating: 4.5, image: 'https://placehold.co/300x200?text=Sapa' },
  { id: 3, name: 'Đà Nẵng', type: 'Thành phố', price: 2000000, rating: 4.8, image: 'https://placehold.co/300x200?text=Da+Nang' },
];

export default function HomePage() {
  const [filter, setFilter] = useState('All');

  const filteredData = filter === 'All' ? mockDestinations : mockDestinations.filter(d => d.type === filter);

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>Khám phá điểm đến</Title>
      
      <Select defaultValue="All" style={{ width: 120, marginBottom: 20 }} onChange={setFilter}>
        <Option value="All">Tất cả</Option>
        <Option value="Biển">Biển</Option>
        <Option value="Núi">Núi</Option>
        <Option value="Thành phố">Thành phố</Option>
      </Select>

      <Row gutter={[16, 16]}>
        {filteredData.map(item => (
          <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
            <Card
              hoverable
              cover={<img alt={item.name} src={item.image} />}
            >
              <Card.Meta 
                title={item.name} 
                description={<Tag color="blue">{item.type}</Tag>} 
              />
              <div style={{ marginTop: '10px' }}>
                <p>Giá tham khảo: <b>{item.price.toLocaleString()} VNĐ</b></p>
                <Rate disabled defaultValue={item.rating} />
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}