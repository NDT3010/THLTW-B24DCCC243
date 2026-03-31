import React, { useState } from 'react';
import { Tabs, Table, Button, Space, Tag, Modal, Input, message, Card, Statistic, Row, Col, Select, Popover, Timeline } from 'antd';
import { Column } from '@ant-design/plots';
import { CheckOutlined, CloseOutlined, SwapOutlined } from '@ant-design/icons';

// --- KIỂU DỮ LIỆU ---
interface Club { id: string; name: string; leader: string; isActive: boolean; }
interface Application { id: string; fullName: string; clubId: string; status: 'Pending' | 'Approved' | 'Rejected'; history: string[]; }

// --- DỮ LIỆU MẪU ---
const initialClubs: Club[] = [
  { id: 'C1', name: 'CLB Lập trình PTIT', leader: 'Nguyễn Văn A', isActive: true },
  { id: 'C2', name: 'CLB Âm nhạc', leader: 'Trần Thị B', isActive: true },
];

const initialApps: Application[] = [
  { id: 'A1', fullName: 'Lê Văn C', clubId: 'C1', status: 'Pending', history: ['Đã nộp đơn lúc 10:00 01/04/2026'] },
  { id: 'A2', fullName: 'Phạm Thị D', clubId: 'C1', status: 'Pending', history: ['Đã nộp đơn lúc 11:00 01/04/2026'] },
  { id: 'A3', fullName: 'Hoàng Văn E', clubId: 'C2', status: 'Approved', history: ['Đã duyệt lúc 09:00 02/04/2026'] },
  { id: 'A4', fullName: 'Vũ Thị F', clubId: 'C2', status: 'Rejected', history: ['Đã từ chối lúc 09:30 02/04/2026 với lý do: Không đủ tiêu chí'] },
];

export default function ClubManagementSystem() {
  const [clubs, setClubs] = useState<Club[]>(initialClubs);
  const [apps, setApps] = useState<Application[]>(initialApps);

  // States cho Modal & RowSelection
  const [selectedAppKeys, setSelectedAppKeys] = useState<React.Key[]>([]);
  const [selectedMemberKeys, setSelectedMemberKeys] = useState<React.Key[]>([]);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [targetClubId, setTargetClubId] = useState('');

  // --- LOGIC TAB 2: QUẢN LÝ ĐƠN ĐĂNG KÍ ---
  const handleApproveBatch = () => {
    const time = new Date().toLocaleString();
    setApps(apps.map(app => selectedAppKeys.includes(app.id) 
      ? { ...app, status: 'Approved', history: [...app.history, `Admin đã Approved lúc ${time}`] } 
      : app
    ));
    message.success(`Đã duyệt ${selectedAppKeys.length} đơn!`);
    setSelectedAppKeys([]);
  };

  const handleRejectBatch = () => {
    if (!rejectReason) return message.error('Vui lòng nhập lý do từ chối!');
    const time = new Date().toLocaleString();
    setApps(apps.map(app => selectedAppKeys.includes(app.id) 
      ? { ...app, status: 'Rejected', history: [...app.history, `Admin đã Rejected lúc ${time} với lý do: ${rejectReason}`] } 
      : app
    ));
    message.success(`Đã từ chối ${selectedAppKeys.length} đơn!`);
    setIsRejectModalOpen(false);
    setSelectedAppKeys([]);
    setRejectReason('');
  };

  const appColumns = [
    { title: 'Họ tên', dataIndex: 'fullName' },
    { 
      title: 'Câu lạc bộ', 
      dataIndex: 'clubId',
      render: (id: string) => clubs.find(c => c.id === id)?.name || id
    },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status',
      render: (s: string) => <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'orange'}>{s}</Tag>
    },
    {
      title: 'Lịch sử',
      render: (_: any, record: Application) => (
        <Popover content={<Timeline items={record.history.map(h => ({ children: h }))} />} title="Lịch sử thao tác">
          <a>Xem lịch sử</a>
        </Popover>
      )
    }
  ];

  // --- LOGIC TAB 3: QUẢN LÝ THÀNH VIÊN (Chỉ Approved) ---
  const members = apps.filter(app => app.status === 'Approved');
  const handleTransferClub = () => {
    if (!targetClubId) return message.error('Vui lòng chọn CLB đích!');
    const time = new Date().toLocaleString();
    setApps(apps.map(app => selectedMemberKeys.includes(app.id) 
      ? { ...app, clubId: targetClubId, history: [...app.history, `Admin đã chuyển sang CLB mới lúc ${time}`] } 
      : app
    ));
    message.success(`Đã chuyển CLB cho ${selectedMemberKeys.length} thành viên!`);
    setIsTransferModalOpen(false);
    setSelectedMemberKeys([]);
    setTargetClubId('');
  };

  // --- LOGIC TAB 4: BÁO CÁO THỐNG KÊ ---
  const stats = {
    pending: apps.filter(a => a.status === 'Pending').length,
    approved: apps.filter(a => a.status === 'Approved').length,
    rejected: apps.filter(a => a.status === 'Rejected').length,
  };

  const chartData = apps.map(app => ({
    clubName: clubs.find(c => c.id === app.clubId)?.name || 'Khác',
    status: app.status,
    count: 1
  }));

  const config = {
    data: chartData,
    xField: 'clubName',
    yField: 'count',
    seriesField: 'status',
    isGroup: true,
    columnStyle: { radius: [4, 4, 0, 0] },
  };

  // --- RENDER GIAO DIỆN CHÍNH ---
  const tabItems = [
    {
      key: '1', label: '1. Danh sách CLB',
      children: (
        <Table dataSource={clubs} rowKey="id" columns={[
          { title: 'Tên CLB', dataIndex: 'name' },
          { title: 'Chủ nhiệm', dataIndex: 'leader' },
          { title: 'Hoạt động', dataIndex: 'isActive', render: (v: boolean) => <Tag color={v ? 'blue' : 'default'}>{v ? 'Có' : 'Không'}</Tag> },
          { title: 'Thao tác', render: () => <Space><a>Sửa</a><a style={{color:'red'}}>Xóa</a></Space> }
        ]} />
      )
    },
    {
      key: '2', label: '2. Quản lý Đơn đăng ký',
      children: (
        <div>
          <Space style={{ marginBottom: 16 }}>
            <Button type="primary" icon={<CheckOutlined />} disabled={selectedAppKeys.length === 0} onClick={handleApproveBatch}>
              Duyệt {selectedAppKeys.length} đơn
            </Button>
            <Button danger icon={<CloseOutlined />} disabled={selectedAppKeys.length === 0} onClick={() => setIsRejectModalOpen(true)}>
              Từ chối {selectedAppKeys.length} đơn
            </Button>
          </Space>
          <Table 
            rowSelection={{ selectedRowKeys: selectedAppKeys, onChange: setSelectedAppKeys }} 
            dataSource={apps} columns={appColumns} rowKey="id" 
          />
        </div>
      )
    },
    {
      key: '3', label: '3. Quản lý Thành viên',
      children: (
        <div>
          <Button type="primary" icon={<SwapOutlined />} disabled={selectedMemberKeys.length === 0} onClick={() => setIsTransferModalOpen(true)} style={{ marginBottom: 16 }}>
            Đổi CLB cho {selectedMemberKeys.length} thành viên
          </Button>
          <Table 
            rowSelection={{ selectedRowKeys: selectedMemberKeys, onChange: setSelectedMemberKeys }} 
            dataSource={members} columns={appColumns} rowKey="id" 
          />
        </div>
      )
    },
    {
      key: '4', label: '4. Báo cáo & Thống kê',
      children: (
        <Space direction="vertical" size="large" style={{ display: 'flex' }}>
          <Row gutter={16}>
            <Col span={6}><Card><Statistic title="Tổng số CLB" value={clubs.length} /></Card></Col>
            <Col span={6}><Card><Statistic title="Đơn Pending" value={stats.pending} valueStyle={{ color: '#faad14' }} /></Card></Col>
            <Col span={6}><Card><Statistic title="Đơn Approved" value={stats.approved} valueStyle={{ color: '#52c41a' }} /></Card></Col>
            <Col span={6}><Card><Statistic title="Đơn Rejected" value={stats.rejected} valueStyle={{ color: '#ff4d4f' }} /></Card></Col>
          </Row>
          <Card title="Biểu đồ trạng thái đơn theo CLB">
            <div style={{ height: 300 }}><Column {...config} /></div>
          </Card>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24, background: '#f5f5f5', minHeight: '100vh' }}>
      <Card title={<h2>Hệ thống Quản lý Câu lạc bộ</h2>}>
        <Tabs items={tabItems} />
      </Card>

      {/* Modal Từ chối đơn */}
      <Modal title="Lý do từ chối" open={isRejectModalOpen} onOk={handleRejectBatch} onCancel={() => setIsRejectModalOpen(false)}>
        <Input.TextArea rows={4} placeholder="Nhập lý do bắt buộc..." value={rejectReason} onChange={e => setRejectReason(e.target.value)} />
      </Modal>

      {/* Modal Chuyển CLB */}
      <Modal title={`Đổi CLB cho ${selectedMemberKeys.length} thành viên`} open={isTransferModalOpen} onOk={handleTransferClub} onCancel={() => setIsTransferModalOpen(false)}>
        <p>Chọn Câu lạc bộ muốn chuyển đến:</p>
        <Select style={{ width: '100%' }} placeholder="Chọn CLB" value={targetClubId} onChange={setTargetClubId}>
          {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
      </Modal>
    </div>
  );
}