import React from 'react';
import { Modal, Form, Input, DatePicker, Select } from 'antd';
import moment from 'moment';
import { useTaskContext } from '../context/TaskContext';

interface TaskModalProps {
  open: boolean;
  onCancel: () => void;
}

export default function TaskModal({ open, onCancel }: TaskModalProps) {
  const [form] = Form.useForm();
  const { addTask } = useTaskContext();

  const handleOk = () => {
    form.validateFields().then(values => {
      addTask({
        ...values,
        deadline: values.deadline.toISOString(),
      });
      form.resetFields();
      onCancel();
    });
  };

  return (
    <Modal title="Thêm Task Mới" open={open} onOk={handleOk} onCancel={onCancel} destroyOnClose>
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Tên Task" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
          <Input placeholder="VD: Hoàn thiện API login" />
        </Form.Item>
        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item name="deadline" label="Deadline" rules={[{ required: true }]}>
          <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
        </Form.Item>
        <Form.Item name="priority" label="Độ ưu tiên" rules={[{ required: true }]}>
          <Select options={[
            { value: 'High', label: 'Cao' },
            { value: 'Medium', label: 'Trung bình' },
            { value: 'Low', label: 'Thấp' }
          ]} />
        </Form.Item>
        <Form.Item name="tag" label="Tag" rules={[{ required: true }]}>
          <Input placeholder="VD: Backend, Frontend..." />
        </Form.Item>
      </Form>
    </Modal>
  );
}