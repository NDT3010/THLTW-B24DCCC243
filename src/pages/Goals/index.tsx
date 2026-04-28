import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { Card, Progress, Row, Col, Segmented, Button, Drawer, InputNumber, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const Goals: React.FC = () => {
  const [filter, setFilter] = useState<string | number>('Tất cả');
  const [openDrawer, setOpenDrawer] = useState(false);

  const goals = [
    { id: 1, name: 'Giảm cân', type: 'Giảm mỡ', current: 65, target: 60, deadline: '2026-06-01', status: 'Đang thực hiện' },
    { id: 2, name: 'Chạy 5km', type: 'Sức bền', current: 3, target: 5, deadline: '2026-05-15', status: 'Đang thực hiện' },
  ];

  return (
    <PageContainer>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Segmented options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']} value={filter} onChange={setFilter} />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpenDrawer(true)}>Thêm mục tiêu</Button>
      </div>

      <Row gutter={[16, 16]}>
        {goals.map(goal => {
          const percent = Math.round((goal.current / goal.target) * 100);
          return (
            <Col span={8} key={goal.id}>
              <Card title={goal.name} extra={<a href="#">Sửa</a>}>
                <p><strong>Loại:</strong> {goal.type}</p>
                <p><strong>Deadline:</strong> {goal.deadline}</p>
                <p><strong>Trạng thái:</strong> {goal.status}</p>
                <Progress percent={percent} status={percent >= 100 ? "success" : "active"} />
                <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>Cập nhật tiến độ:</span>
                  <InputNumber min={0} defaultValue={goal.current} style={{ width: 80 }} />
                  <span>/ {goal.target}</span>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Drawer title="Thêm mục tiêu mới" placement="right" onClose={() => setOpenDrawer(false)} open={openDrawer}>
        <p>Form thêm mục tiêu đặt ở đây...</p>
      </Drawer>
    </PageContainer>
  );
};

export default Goals;