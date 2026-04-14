import React, { useState } from 'react';
import { 
  Table, Button, Space, Modal, Form, Input, Select, 
  InputNumber, message, Popconfirm, Tag, Tooltip 
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface Course {
  id: string;
  name: string;
  instructor: string;
  studentCount: number;
  status: 'OPEN' | 'CLOSED' | 'PAUSED';
  description: string;
}

// Mock Data ban đầu
const initialData: Course[] = [
  { id: 'C01', name: 'ReactJS Cơ bản', instructor: 'Nguyễn Văn A', studentCount: 50, status: 'OPEN', description: '<p>Khóa học basic</p>' },
  { id: 'C02', name: 'Toán Rời Rạc 1', instructor: 'Trần Thị B', studentCount: 0, status: 'PAUSED', description: '<p>Logic và Suy luận</p>' },
  { id: 'C03', name: 'Lập trình Java OOP', instructor: 'Nguyễn Văn A', studentCount: 120, status: 'CLOSED', description: '<p>OOP Thực chiến</p>' },
];

const INSTRUCTORS = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C'];

const CourseManagement: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(initialData);
  const [searchText, setSearchText] = useState('');
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [form] = Form.useForm();


  const handleOpenModal = (course?: Course) => {
    setEditingCourse(course || null);
    if (course) {
      form.setFieldsValue(course);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
    message.success('Đã xóa khóa học thành công!');
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      
      const isDuplicateName = courses.some(
        c => c.name.toLowerCase() === values.name.toLowerCase() && c.id !== editingCourse?.id
      );

      if (isDuplicateName) {
        message.error('Tên khóa học đã tồn tại!');
        return;
      }

      if (editingCourse) {
        // Cập nhật
        setCourses(courses.map(c => c.id === editingCourse.id ? { ...c, ...values } : c));
        message.success('Cập nhật thành công!');
      } else {
        const newCourse: Course = {
          ...values,
          id: `C${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`, 
        };
        setCourses([...courses, newCourse]);
        message.success('Thêm mới thành công!');
      }
      setIsModalVisible(false);
    } catch (error) {
      console.log('Validation Failed:', error);
    }
  };

  // --- CẤU HÌNH TABLE COLUMNS ---
  const columns: ColumnsType<Course> = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { 
      title: 'Tên khóa học', 
      dataIndex: 'name', 
      key: 'name',
      filteredValue: [searchText],
      onFilter: (value, record) => record.name.toLowerCase().includes((value as string).toLowerCase()),
    },
    { 
      title: 'Giảng viên', 
      dataIndex: 'instructor', 
      key: 'instructor',
      filters: INSTRUCTORS.map(i => ({ text: i, value: i })),
      onFilter: (value, record) => record.instructor === value,
    },
    { 
      title: 'Số lượng', 
      dataIndex: 'studentCount', 
      key: 'studentCount',
      sorter: (a, b) => a.studentCount - b.studentCount, 
    },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      key: 'status',
      filters: [
        { text: 'Đang mở', value: 'OPEN' },
        { text: 'Đã kết thúc', value: 'CLOSED' },
        { text: 'Tạm dừng', value: 'PAUSED' },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status) => {
        const colorMap = { OPEN: 'green', CLOSED: 'red', PAUSED: 'orange' };
        const textMap = { OPEN: 'Đang mở', CLOSED: 'Đã kết thúc', PAUSED: 'Tạm dừng' };
        return <Tag color={colorMap[status as keyof typeof colorMap]}>{textMap[status as keyof typeof textMap]}</Tag>;
      }
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => handleOpenModal(record)}>Sửa</Button>
          
          {record.studentCount === 0 ? (
            <Popconfirm title="Bạn có chắc chắn muốn xóa khóa học này?" onConfirm={() => handleDelete(record.id)}>
              <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
            </Popconfirm>
          ) : (
            <Tooltip title="Chỉ được xóa khóa học chưa có học viên">
              <Button type="link" danger disabled icon={<DeleteOutlined />}>Xóa</Button>
            </Tooltip>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Quản lý khóa học Online</h2>
        <Space>
          <Input.Search 
            placeholder="Tìm kiếm tên khóa học" 
            allowClear 
            onSearch={(val) => setSearchText(val)} 
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
            Thêm mới
          </Button>
        </Space>
      </div>

      <Table columns={columns} dataSource={courses} rowKey="id" bordered />

      <Modal
        title={editingCourse ? 'Chỉnh sửa khóa học' : 'Thêm mới khóa học'}
        open={isModalVisible}
        onOk={handleSave}
        onCancel={() => setIsModalVisible(false)}
        width={700}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item 
            name="name" 
            label="Tên khóa học" 
            rules={[
              { required: true, message: 'Vui lòng nhập tên khóa học!' },
              { max: 100, message: 'Tên khóa học tối đa 100 ký tự!' }
            ]}
          >
            <Input placeholder="Nhập tên khóa học" />
          </Form.Item>

          <Form.Item name="instructor" label="Giảng viên" rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}>
            <Select placeholder="Chọn giảng viên">
              {INSTRUCTORS.map(instructor => (
                <Select.Option key={instructor} value={instructor}>{instructor}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="studentCount" label="Số lượng học viên" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}>
            <Select placeholder="Chọn trạng thái">
              <Select.Option value="OPEN">Đang mở</Select.Option>
              <Select.Option value="PAUSED">Tạm dừng</Select.Option>
              <Select.Option value="CLOSED">Đã kết thúc</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="description" label="Mô tả khóa học (HTML)">
            <Input.TextArea rows={4} placeholder="Nhập mã HTML hoặc nội dung mô tả..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CourseManagement;