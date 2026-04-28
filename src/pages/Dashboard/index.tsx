import React from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { Row, Col, Card, Statistic, Timeline } from 'antd';
import { FireOutlined, CalendarOutlined, TrophyOutlined, RiseOutlined } from '@ant-design/icons';

const Dashboard: React.FC = () => {
  return (
    <PageContainer>
      {/* 4 Thẻ chỉ số nhanh */}
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng buổi tập (Tháng)" value={12} prefix={<CalendarOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng calo đã đốt" value={4500} suffix="kcal" prefix={<FireOutlined style={{ color: 'red' }}/>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Streak (Ngày liên tiếp)" value={3} prefix={<RiseOutlined style={{ color: 'green' }}/>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Mục tiêu hoàn thành" value={80} suffix="%" prefix={<TrophyOutlined style={{ color: 'gold' }}/>} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {/* Biểu đồ (Placeholder) */}
        <Col span={16}>
          <Card title="Thống kê tập luyện & Cân nặng" style={{ height: '100%' }}>
            <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
              <em>(Khu vực tích hợp @ant-design/charts cho Biểu đồ cột và đường)</em>
            </div>
          </Card>
        </Col>
        
        {/* Timeline 5 buổi tập gần nhất */}
        <Col span={8}>
          <Card title="Hoạt động gần đây">
            <Timeline>
              <Timeline.Item color="green">Hôm nay - Chạy bộ (45p)</Timeline.Item>
              <Timeline.Item color="green">Hôm qua - Tập tạ (60p)</Timeline.Item>
              <Timeline.Item color="red">25/04 - Bỏ lỡ buổi Yoga</Timeline.Item>
              <Timeline.Item color="green">24/04 - Đạp xe (30p)</Timeline.Item>
              <Timeline.Item color="green">22/04 - HIIT (20p)</Timeline.Item>
            </Timeline>
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default Dashboard;