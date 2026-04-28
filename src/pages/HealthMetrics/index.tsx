import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { Table, Button, Space, Tag, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

// Sử dụng lại hàm tính BMI từ utils
const calculateBMI = (weight: number, height: number) => Number((weight / Math.pow(height / 100, 2)).toFixed(2));
const getBMITag = (bmi: number) => {
  if (bmi < 18.5) return { color: 'blue', text: 'Thiếu cân' };
  if (bmi <= 24.9) return { color: 'green', text: 'Bình thường' };
  if (bmi <= 29.9) return { color: 'orange', text: 'Thừa cân' };
  return { color: 'red', text: 'Béo phì' };
};

const HealthMetrics: React.FC = () => {
  const [data, setData] = useState([
    { id: '1', date: '2026-04-28', weight: 65, height: 170, heartRate: 72, sleep: 7.5 },
    { id: '2', date: '2026-04-21', weight: 66, height: 170, heartRate: 75, sleep: 6 },
  ]);

  const columns = [
    { title: 'Ngày', dataIndex: 'date', key: 'date' },
    { title: 'Cân nặng (kg)', dataIndex: 'weight', key: 'weight' },
    { title: 'Chiều cao (cm)', dataIndex: 'height', key: 'height' },
    {
      title: 'BMI',
      key: 'bmi',
      render: (_, record: any) => {
        const bmi = calculateBMI(record.weight, record.height);
        const tag = getBMITag(bmi);
        return <Tag color={tag.color}>{bmi} - {tag.text}</Tag>;
      },
    },
    { title: 'Nhịp tim nghỉ (bpm)', dataIndex: 'heartRate', key: 'heartRate' },
    { title: 'Giờ ngủ', dataIndex: 'sleep', key: 'sleep' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record: any) => (
        <Popconfirm title="Xóa chỉ số" onConfirm={() => setData(data.filter(d => d.id !== record.id))}>
          <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <PageContainer>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />}>Thêm chỉ số</Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />
    </PageContainer>
  );
};

export default HealthMetrics;