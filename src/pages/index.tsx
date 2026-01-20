import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Popconfirm, message, Space } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// 1. Dữ liệu mẫu khởi tạo (theo yêu cầu)
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const initialData: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
  { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
  { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

export default function ProductPage() {
  const [data, setData] = useState<Product[]>(initialData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm(); // Hook quản lý Form

  // --- Xử lý Tìm kiếm ---
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  // Lọc dữ liệu theo từ khóa (không phân biệt hoa thường)
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // --- Xử lý Xóa sản phẩm ---
  const handleDelete = (id: number) => {
    const newData = data.filter((item) => item.id !== id);
    setData(newData);
    message.success('Đã xóa sản phẩm thành công!');
  };

  // --- Xử lý Thêm sản phẩm mới ---
  const handleAddProduct = (values: any) => {
    const newProduct: Product = {
      id: Date.now(), // Tạo ID ngẫu nhiên đơn giản
      name: values.name,
      price: values.price,
      quantity: values.quantity,
    };

    setData([...data, newProduct]);
    message.success('Thêm sản phẩm thành công!');
    setIsModalOpen(false);
    form.resetFields(); // Reset form sau khi thêm
  };

  // --- Cấu hình cột cho bảng (Table) ---
  const columns: ColumnsType<Product> = [
    {
      title: 'STT',
      key: 'index',
      render: (_text, _record, index) => index + 1, // Số thứ tự tự động
      width: 60,
      align: 'center',
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (price) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price),
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, record) => (
        <Popconfirm
          title="Xóa sản phẩm"
          description="Bạn có chắc chắn muốn xóa sản phẩm này không?"
          onConfirm={() => handleDelete(record.id)}
          okText="Có"
          cancelText="Không"
        >
          <Button danger icon={<DeleteOutlined />}>
            Xóa
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý Sản phẩm</h2>

      {/* Thanh công cụ: Tìm kiếm và Nút thêm */}
      <Space style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Input.Search
          placeholder="Tìm kiếm theo tên sản phẩm..."
          onChange={handleSearch}
          style={{ width: 300 }}
          allowClear
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
          Thêm sản phẩm mới
        </Button>
      </Space>

      {/* Bảng hiển thị danh sách */}
      <Table 
        columns={columns} 
        dataSource={filteredData} 
        rowKey="id" 
        pagination={{ pageSize: 5 }} 
      />

      {/* Modal Form Thêm sản phẩm */}
      <Modal
        title="Thêm sản phẩm mới"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null} // Ẩn footer mặc định để dùng nút Submit của Form
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddProduct}
          autoComplete="off"
        >
          {/* Validate: Tên sản phẩm bắt buộc */}
          <Form.Item
            label="Tên sản phẩm"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
          >
            <Input placeholder="Nhập tên sản phẩm" />
          </Form.Item>

          {/* Validate: Giá bắt buộc, là số dương */}
          <Form.Item
            label="Giá"
            name="price"
            rules={[
              { required: true, message: 'Vui lòng nhập giá!' },
              { type: 'number', min: 1, message: 'Giá phải là số dương!' }
            ]}
          >
            <InputNumber 
              style={{ width: '100%' }} 
              placeholder="Nhập giá" 
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/\$\s?|(,*)/g, '') as any}
            />
          </Form.Item>

          {/* Validate: Số lượng bắt buộc, số nguyên dương */}
          <Form.Item
            label="Số lượng"
            name="quantity"
            rules={[
              { required: true, message: 'Vui lòng nhập số lượng!' },
              // Kiểm tra số nguyên bằng regex hoặc thuộc tính của InputNumber
              { type: 'integer', min: 1, message: 'Số lượng phải là số nguyên dương!' }
            ]}
          >
            <InputNumber style={{ width: '100%' }} placeholder="Nhập số lượng" precision={0} />
          </Form.Item>

          <Form.Item style={{ textAlign: 'right', marginTop: 20 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">
                Lưu sản phẩm
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}