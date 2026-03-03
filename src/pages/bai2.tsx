import { useState, useEffect } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, Select, DatePicker, InputNumber, Progress } from 'antd';

const Content = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={style}>{children}</div>
);

const StudyManager = () => {
  const [categories] = useState<string[]>(['Toán', 'Văn', 'Anh', 'Khoa học', 'Công nghệ']);
  const [logs, setLogs] = useState<any[]>([]);
  const [goal] = useState(20); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const savedLogs = localStorage.getItem('studyLogs');
    if (savedLogs) setLogs(JSON.parse(savedLogs));
  }, []);

  useEffect(() => {
    localStorage.setItem('studyLogs', JSON.stringify(logs));
  }, [logs]);

  const onFinish = (values: any) => {
    const newLog = { 
      ...values, 
      id: Date.now(), 
      date: values.date.format('YYYY-MM-DD HH:mm') 
    };
    setLogs([...logs, newLog]);
    setIsModalOpen(false);
    form.resetFields();
  };

  const totalHours = logs.reduce((acc, curr) => acc + curr.duration, 0);

  const columns = [
    { title: 'Môn học', dataIndex: 'category', key: 'category' },
    { title: 'Thời gian', dataIndex: 'date', key: 'date' },
    { title: 'Thời lượng (h)', dataIndex: 'duration', key: 'duration' },
    { 
      title: 'Hành động', 
      key: 'action',
      render: (_: any, record: any) => (
        <Button danger onClick={() => setLogs(logs.filter(l => l.id !== record.id))}>
          Xóa
        </Button>
      )
    },
  ] as any;

  return (
    <Content style={{ padding: '20px' }}>
      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: '1',
            label: 'Tiến độ học tập',
            children: (
              <>
                <Button type="primary" onClick={() => setIsModalOpen(true)} style={{ marginBottom: 16 }}>
                  Thêm buổi học
                </Button>
                <Table dataSource={logs} columns={columns} rowKey="id" />
              </>
            ),
          },
          {
            key: '2',
            label: 'Mục tiêu tháng',
            children: (
              <div style={{ maxWidth: 400 }}>
                <h3>Mục tiêu: {goal} giờ / tháng</h3>
                <Progress type="circle" percent={Math.min(100, Math.round((totalHours / goal) * 100))} />
                <p>{totalHours >= goal ? "🎉 Đạt mục tiêu!" : `Còn thiếu ${goal - totalHours} giờ.`}</p>
              </div>
            ),
          },
        ]}
      />

      <Modal title="Thêm buổi học" open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="category" label="Môn học" rules={[{ required: true }]}>
            <Select options={categories.map(cat => ({ label: cat, value: cat }))} />
          </Form.Item>
          <Form.Item name="date" label="Ngày giờ học" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (giờ)" rules={[{ required: true }]}>
            <InputNumber min={0.5} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="content" label="Nội dung">
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>
    </Content>
  );
};

export default StudyManager;