import React, { useState } from 'react';
import { Table, Button, Space, Tag, Popconfirm, message, Modal, Form, Input, Select, InputNumber, DatePicker } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface WorkoutRecord {
  id: string;
  date: string;
  type: string;
  duration: number;
  calories: number;
  note: string;
  status: 'Completed' | 'Missed';
}

const WorkoutLog: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // Dữ liệu mẫu (Mock data)
  const [data, setData] = useState<WorkoutRecord[]>([
    { id: '1', date: '2026-04-28', type: 'Cardio', duration: 45, calories: 350, note: 'Chạy bộ công viên', status: 'Completed' },
    { id: '2', date: '2026-04-27', type: 'Strength', duration: 60, calories: 400, note: 'Nâng tạ tay', status: 'Completed' },
    { id: '3', date: '2026-04-26', type: 'Yoga', duration: 30, calories: 150, note: 'Tập giãn cơ', status: 'Missed' },
  ]);

  const handleDelete = (id: string) => {
    setData(data.filter(item => item.id !== id));
    message.success('Đã xóa buổi tập thành công');
  };

  const handleFinish = () => {
    // Xử lý thêm/sửa logic ở đây
    message.success('Đã lưu thông tin buổi tập');
    setIsModalVisible(false);
    form.resetFields();
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date', key: 'date' },
    { title: 'Loại bài tập', dataIndex: 'type', key: 'type' },
    { title: 'Thời lượng (phút)', dataIndex: 'duration', key: 'duration' },
    { title: 'Calo đốt', dataIndex: 'calories', key: 'calories' },
    { title: 'Ghi chú', dataIndex: 'note', key: 'note' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Completed' ? 'green' : 'red'}>
          {status === 'Completed' ? 'Hoàn thành' : 'Bỏ lỡ'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: WorkoutRecord) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => setIsModalVisible(true)}>Sửa</Button>
          <Popconfirm
            title="Xóa buổi tập"
            description="Bạn có chắc chắn muốn xóa buổi tập này không?"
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

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        {/* Nơi đặt các input tìm kiếm/lọc */}
        <Space>
          <Input.Search placeholder="Tìm kiếm theo tên..." style={{ width: 250 }} />
          <DatePicker.RangePicker />
        </Space>
        
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
          Thêm buổi tập
        </Button>
      </div>

      <Table columns={columns} dataSource={data} rowKey="id" />

      {/* Modal Form thêm/sửa buổi tập */}
      <Modal title="Thông tin buổi tập" open={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="date" label="Ngày tập" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="type"
            label="Loại bài tập"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: 'Cardio', label: 'Cardio' },
                { value: 'Strength', label: 'Strength' },
                { value: 'Yoga', label: 'Yoga' },
                { value: 'HIIT', label: 'HIIT' },
                { value: 'Other', label: 'Other' },
              ]}
            />
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="calories" label="Calo đốt">
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="note" label="Ghi chú">
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WorkoutLog;