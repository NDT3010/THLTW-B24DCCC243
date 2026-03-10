import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, Tag, Modal, Form, Card } from 'antd';

interface Question {
  id: string;
  subject: string;
  content: string;
  difficulty: 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';
  knowledgeBlock: string;
}

const mockData: Question[] = [
  { id: 'Q001', subject: 'Lập trình C', content: 'Con trỏ là gì?', difficulty: 'Trung bình', knowledgeBlock: 'Cơ bản' },
  { id: 'Q002', subject: 'Cơ sở dữ liệu', content: 'Khóa chính là gì?', difficulty: 'Dễ', knowledgeBlock: 'Tổng quan' },
];

export default function QuestionBankManager() {
  const [data, setData] = useState<Question[]>(mockData);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: 'Mã CH', dataIndex: 'id', key: 'id' },
    { title: 'Môn học', dataIndex: 'subject', key: 'subject' },
    { title: 'Nội dung', dataIndex: 'content', key: 'content', ellipsis: true },
    { title: 'Khối kiến thức', dataIndex: 'knowledgeBlock', key: 'knowledgeBlock' },
    {
      title: 'Mức độ',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (level: string) => {
        const colorMap: Record<string, string> = { 'Dễ': 'green', 'Trung bình': 'blue', 'Khó': 'orange', 'Rất khó': 'red' };
        return <Tag color={colorMap[level]}>{level}</Tag>;
      },
    },
    {
      title: 'Hành động',
      key: 'action',
      render: () => (
        <Space size="middle">
          <a>Sửa</a>
          <a style={{ color: 'red' }}>Xóa</a>
        </Space>
      ),
    },
  ];

  const handleAdd = (values: any) => {
    const newQuestion: Question = {
      id: `Q00${data.length + 1}`,
      ...values,
    };
    setData([...data, newQuestion]);
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <Card title="Quản lý Câu hỏi Tự luận">
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Tìm theo nội dung..." style={{ width: 250 }} />
        <Select placeholder="Chọn môn học" style={{ width: 150 }} options={[{ value: 'Lập trình C', label: 'Lập trình C' }, { value: 'Cơ sở dữ liệu', label: 'Cơ sở dữ liệu' }]} />
        <Select placeholder="Mức độ khó" style={{ width: 150 }} options={[{ value: 'Dễ', label: 'Dễ' }, { value: 'Khó', label: 'Khó' }]} />
        <Button type="primary" onClick={() => setIsModalVisible(true)}>Thêm câu hỏi mới</Button>
      </Space>

      <Table columns={columns} dataSource={data} rowKey="id" />

      <Modal title="Thêm câu hỏi mới" open={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item name="subject" label="Môn học" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="knowledgeBlock" label="Khối kiến thức" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="difficulty" label="Mức độ khó" rules={[{ required: true }]}>
            <Select options={[{ value: 'Dễ', label: 'Dễ' }, { value: 'Trung bình', label: 'Trung bình' }, { value: 'Khó', label: 'Khó' }, { value: 'Rất khó', label: 'Rất khó' }]} />
          </Form.Item>
          <Form.Item name="content" label="Nội dung câu hỏi" rules={[{ required: true }]}>
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}