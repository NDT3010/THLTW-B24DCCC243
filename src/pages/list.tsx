import React, { useState } from 'react';
import { Table, Tag, Button, Space, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import { useTaskContext, Task } from '../context/TaskContext';
import TaskModal from '../components/TaskModal';

export default function TaskList() {
  const { tasks, deleteTask } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    {
      title: 'Tên Task',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: 'Cần làm', value: 'TODO' },
        { text: 'Đang làm', value: 'DOING' },
        { text: 'Hoàn thành', value: 'DONE' },
      ],
      onFilter: (value: any, record: Task) => record.status === value,
      render: (status: string) => {
        const color = status === 'DONE' ? 'green' : status === 'DOING' ? 'blue' : 'default';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      sorter: (a: Task, b: Task) => moment(a.deadline).unix() - moment(b.deadline).unix(),
      render: (date: string) => moment(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Task) => (
        <Space size="middle">
          <Popconfirm title="Xóa task này?" onConfirm={() => deleteTask(record.id)}>
            <Button danger type="text" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Danh sách công việc</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
          Thêm Task Mới
        </Button>
      </div>
      
      <Table dataSource={tasks} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
      <TaskModal open={isModalOpen} onCancel={() => setIsModalOpen(false)} />
    </div>
  );
}