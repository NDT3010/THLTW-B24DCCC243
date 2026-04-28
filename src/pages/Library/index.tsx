import React from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { Card, Row, Col, Tag, Input, Select, Space, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Meta } = Card;

const Library: React.FC = () => {
  const exercises = [
    { id: 1, name: 'Push Up', muscle: 'Chest', difficulty: 'Trung bình', desc: 'Chống đẩy cơ bản', calo: 100, img: 'https://placehold.co/300x150' },
    { id: 2, name: 'Squat', muscle: 'Legs', difficulty: 'Dễ', desc: 'Ngồi xổm phát triển thân dưới', calo: 150, img: 'https://placehold.co/300x150' },
    { id: 3, name: 'Plank', muscle: 'Core', difficulty: 'Khó', desc: 'Tập cơ bụng cốt lõi', calo: 80, img: 'https://placehold.co/300x150' },
  ];

  return (
    <PageContainer>
      <div style={{ marginBottom: 24 }}>
        <Space size="large">
          <Input placeholder="Tên bài tập..." prefix={<SearchOutlined />} style={{ width: 200 }} />
          <Select placeholder="Nhóm cơ" style={{ width: 150 }}>
            <Select.Option value="Chest">Chest</Select.Option>
            <Select.Option value="Legs">Legs</Select.Option>
            <Select.Option value="Core">Core</Select.Option>
          </Select>
          <Select placeholder="Mức độ khó" style={{ width: 150 }}>
            <Select.Option value="Dễ">Dễ</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Khó">Khó</Select.Option>
          </Select>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        {exercises.map(ex => (
          <Col span={8} key={ex.id}>
            <Card
              hoverable
              cover={<img alt={ex.name} src={ex.img} />}
              actions={[
                <Button type="link">Xem chi tiết</Button>,
              ]}
            >
              <Meta 
                title={ex.name} 
                description={
                  <>
                    <p style={{ margin: '8px 0' }}>{ex.desc}</p>
                    <Space>
                      <Tag color="blue">{ex.muscle}</Tag>
                      <Tag color={ex.difficulty === 'Khó' ? 'red' : ex.difficulty === 'Trung bình' ? 'orange' : 'green'}>
                        {ex.difficulty}
                      </Tag>
                    </Space>
                    <div style={{ marginTop: 8 }}>🔥 ~{ex.calo} kcal/giờ</div>
                  </>
                } 
              />
            </Card>
          </Col>
        ))}
      </Row>
    </PageContainer>
  );
};

export default Library;