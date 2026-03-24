import React, { useState } from 'react';
import { Tabs, Table, Button, Space, Input, Select, Form, message, Card, Typography, Tag } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';

const { Title } = Typography;

// --- ĐỊNH NGHĨA KIỂU DỮ LIỆU ---
interface FieldConfig {
  id: string;
  fieldName: string;
  dataType: 'String' | 'Number' | 'Date';
}

// Dữ liệu mẫu ban đầu cho phần cấu hình
const initialConfigs: FieldConfig[] = [
  { id: '1', fieldName: 'Dân tộc', dataType: 'String' },
  { id: '2', fieldName: 'Điểm trung bình', dataType: 'Number' },
  { id: '3', fieldName: 'Ngày nhập học', dataType: 'Date' },
];

export default function DiplomaManagement() {
  const [configs, setConfigs] = useState<FieldConfig[]>(initialConfigs);
  const [searchForm] = Form.useForm();

  // --- TAB 1: CẤU HÌNH BIỂU MẪU ---
  const configColumns = [
    { title: 'Tên trường thông tin', dataIndex: 'fieldName', key: 'fieldName' },
    { 
      title: 'Kiểu dữ liệu', 
      dataIndex: 'dataType', 
      key: 'dataType',
      render: (type: string) => {
        let color = type === 'Date' ? 'blue' : type === 'Number' ? 'green' : 'orange';
        return <Tag color={color}>{type}</Tag>;
      }
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: () => (
        <Space>
          <a>Sửa</a>
          <a style={{ color: 'red' }}>Xóa</a>
        </Space>
      ),
    },
  ];

  // --- TAB 2: TRA CỨU VĂN BẰNG ---
  const handleSearch = (values: any) => {
    // Thuật toán kiểm tra số lượng tham số đã nhập
    // Lọc ra các trường có giá trị thực (không bị undefined hay rỗng)
    const filledFields = Object.values(values).filter(val => val !== undefined && val !== '');
    
    if (filledFields.length < 2) {
      message.error('Vui lòng nhập ít nhất 2 tham số để hệ thống tra cứu!');
      return;
    }

    message.success('Hợp lệ! Đang tìm kiếm văn bằng...');
    console.log('Dữ liệu gửi lên API:', values);
    // TODO: Gọi API tìm kiếm và tăng biến đếm "tổng số lượt tra cứu" ở đây
  };

  // --- CẤU HÌNH CÁC TAB ---
  const tabItems = [
    {
      key: '1',
      label: 'Cấu hình biểu mẫu',
      children: (
        <div>
          <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}>
            Thêm trường dữ liệu
          </Button>
          <Table dataSource={configs} columns={configColumns} rowKey="id" pagination={false} />
        </div>
      ),
    },
    {
      key: '2',
      label: 'Tra cứu văn bằng',
      children: (
        <Card title="Nhập thông tin tra cứu (Tối thiểu 2 trường)" bordered={false}>
          <Form form={searchForm} layout="vertical" onFinish={handleSearch}>
            <Space wrap size="large" style={{ marginBottom: 16 }}>
              <Form.Item name="diplomaNo" label="Số hiệu văn bằng">
                <Input placeholder="VD: B123456" />
              </Form.Item>
              <Form.Item name="registerNo" label="Số vào sổ">
                <Input placeholder="VD: 001/2026" />
              </Form.Item>
              <Form.Item name="studentId" label="Mã sinh viên">
                <Input placeholder="Nhập MSV..." />
              </Form.Item>
              <Form.Item name="fullName" label="Họ và tên">
                <Input placeholder="Nhập họ tên..." />
              </Form.Item>
              <Form.Item name="dob" label="Ngày sinh">
                <Input placeholder="DD/MM/YYYY" />
              </Form.Item>
            </Space>
            <div>
              <Button type="primary" htmlType="submit" icon={<SearchOutlined />} size="large">
                Tìm kiếm
              </Button>
            </div>
          </Form>
        </Card>
      ),
    }
  ];

  return (
    <div style={{ padding: 30, background: '#f0f2f5', minHeight: '100vh' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
        Hệ Thống Quản Lý Văn Bằng Tốt Nghiệp
      </Title>
      <Card>
        <Tabs defaultActiveKey="2" items={tabItems} size="large" />
      </Card>
    </div>
  );
}