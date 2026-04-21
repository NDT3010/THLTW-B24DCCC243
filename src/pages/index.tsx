import React, { useState } from 'react';
import { 
  Table, Button, Space, Modal, Form, Input, Select, 
  message, Popconfirm, Tag, Card 
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// 1. Khai báo Interface dữ liệu
interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnail: string;
  tags: string[];
  status: 'DRAFT' | 'PUBLISHED';
  views: number;
  createdAt: string;
}

// Dữ liệu mẫu (Mock Data)
const initialPosts: Post[] = [
  {
    id: 'P01',
    title: 'Hướng dẫn học ReactJS cơ bản',
    slug: 'huong-dan-hoc-reactjs-co-ban',
    content: '## Giới thiệu ReactJS\nReact là một thư viện...',
    thumbnail: 'https://example.com/react.png',
    tags: ['ReactJS', 'Frontend'],
    status: 'PUBLISHED',
    views: 1250,
    createdAt: '2023-10-01',
  },
  {
    id: 'P02',
    title: 'Tìm hiểu về UmiJS 4',
    slug: 'tim-hieu-ve-umijs-4',
    content: '## UmiJS là gì?\nUmi là một framework...',
    thumbnail: 'https://example.com/umi.png',
    tags: ['UmiJS', 'ReactJS'],
    status: 'DRAFT',
    views: 0,
    createdAt: '2023-10-15',
  }
];

// Danh sách Tag giả lập (sau này lấy từ API Quản lý thẻ)
const AVAILABLE_TAGS = ['ReactJS', 'VueJS', 'UmiJS', 'Frontend', 'Backend', 'Tips'];

const PostManagement: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form] = Form.useForm();

  // --- Xử lý sự kiện ---
  const handleOpenModal = (post?: Post) => {
    setEditingPost(post || null);
    if (post) {
      form.setFieldsValue(post);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
    message.success('Đã xóa bài viết thành công!');
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      
      if (editingPost) {
        setPosts(posts.map(p => p.id === editingPost.id ? { ...p, ...values } : p));
        message.success('Cập nhật bài viết thành công!');
      } else {
        const newPost: Post = {
          ...values,
          id: `P${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
          views: 0,
          createdAt: new Date().toISOString().split('T')[0],
        };
        setPosts([newPost, ...posts]);
        message.success('Thêm bài viết mới thành công!');
      }
      setIsModalVisible(false);
    } catch (error) {
      console.log('Validation Failed:', error);
    }
  };

  // --- Cấu hình Cột cho Table ---
  const columns: ColumnsType<Post> = [
    { 
      title: 'Tiêu đề', 
      dataIndex: 'title', 
      key: 'title',
      width: '30%'
    },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => (
        <Tag color={status === 'PUBLISHED' ? 'success' : 'warning'}>
          {status === 'PUBLISHED' ? 'Đã đăng' : 'Bản nháp'}
        </Tag>
      )
    },
    { 
      title: 'Thẻ (Tags)', 
      dataIndex: 'tags', 
      key: 'tags',
      render: (tags: string[]) => (
        <Space size={[0, 4]} wrap>
          {tags.map(tag => <Tag color="blue" key={tag}>{tag}</Tag>)}
        </Space>
      )
    },
    { title: 'Lượt xem', dataIndex: 'views', key: 'views' },
    { title: 'Ngày tạo', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => handleOpenModal(record)}>Sửa</Button>
          <Popconfirm 
            title="Xóa bài viết" 
            description="Bạn có chắc chắn muốn xóa bài viết này không?" 
            onConfirm={() => handleDelete(record.id)}
            okText="Đồng ý"
            cancelText="Hủy"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Lọc dữ liệu hiển thị trên Table
  const filteredPosts = posts.filter(post => {
    const matchTitle = post.title.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = statusFilter ? post.status === statusFilter : true;
    return matchTitle && matchStatus;
  });

  return (
    <Card title="Quản lý bài viết" style={{ margin: 24 }}>
      {/* Bộ lọc và Công cụ */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Space>
          <Input.Search 
            placeholder="Tìm kiếm theo tiêu đề..." 
            allowClear 
            onSearch={(val) => setSearchText(val)} 
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 250 }}
          />
          <Select
            placeholder="Lọc theo trạng thái"
            allowClear
            style={{ width: 150 }}
            onChange={(val) => setStatusFilter(val)}
            options={[
              { value: 'PUBLISHED', label: 'Đã đăng' },
              { value: 'DRAFT', label: 'Bản nháp' },
            ]}
          />
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Thêm bài viết
        </Button>
      </div>

      {/* Bảng Dữ liệu */}
      <Table columns={columns} dataSource={filteredPosts} rowKey="id" bordered />

      {/* Modal Thêm / Sửa */}
      <Modal
        title={editingPost ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
        open={isModalVisible}
        onOk={handleSave}
        onCancel={() => setIsModalVisible(false)}
        width={800}
        destroyOnClose
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Tiêu đề bài viết" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
            <Input placeholder="Nhập tiêu đề..." />
          </Form.Item>

          <Form.Item name="slug" label="Đường dẫn tĩnh (Slug)" rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
            <Input placeholder="vd: huong-dan-reactjs" />
          </Form.Item>

          <Form.Item name="thumbnail" label="Ảnh đại diện (URL)">
            <Input placeholder="Nhập đường dẫn ảnh..." />
          </Form.Item>

          <Form.Item name="tags" label="Thẻ (Tags)">
            <Select mode="multiple" placeholder="Chọn thẻ cho bài viết">
              {AVAILABLE_TAGS.map(tag => (
                <Select.Option key={tag} value={tag}>{tag}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}>
            <Select placeholder="Chọn trạng thái">
              <Select.Option value="PUBLISHED">Đã đăng</Select.Option>
              <Select.Option value="DRAFT">Bản nháp</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}>
            <Input.TextArea rows={8} placeholder="Hỗ trợ cú pháp Markdown..." />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default PostManagement;