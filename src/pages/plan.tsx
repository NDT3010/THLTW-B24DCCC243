import { Row, Col, List, Card, Button, Alert, Typography } from 'antd';
import { Pie } from '@ant-design/charts';

const { Title } = Typography;

export default function PlanPage() {
  // Mock data lịch trình đang chọn
  const selectedPlan = [
    { id: 1, name: 'Ăn uống (Hải sản)', cost: 500000, category: 'Ăn uống' },
    { id: 2, name: 'Khách sạn Mường Thanh', cost: 1200000, category: 'Lưu trú' },
    { id: 3, name: 'Vé máy bay', cost: 1500000, category: 'Di chuyển' },
  ];

  const totalCost = selectedPlan.reduce((acc, curr) => acc + curr.cost, 0);
  const budgetLimit = 3000000;
  const isOverBudget = totalCost > budgetLimit;

  // Data cho biểu đồ
  const chartData = selectedPlan.map(item => ({
    type: item.category,
    value: item.cost,
  }));

  const chartConfig = {
    data: chartData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: { type: 'outer', content: '{name} {percentage}' },
  };

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>Lịch trình & Ngân sách của bạn</Title>
      
      {isOverBudget && (
        <Alert message="Cảnh báo: Bạn đã vượt quá ngân sách dự kiến!" type="error" showIcon style={{ marginBottom: 20 }} />
      )}

      <Row gutter={[24, 24]}>
        {/* Cột Lịch trình (Responsive: chiếm toàn bộ màn hình trên Mobile, 1 nửa trên Desktop) */}
        <Col xs={24} md={12}>
          <Card title="Các điểm đến & Chi phí đã chọn">
            <List
              dataSource={selectedPlan}
              renderItem={item => (
                <List.Item actions={[<Button danger type="link">Xóa</Button>]}>
                  <List.Item.Meta title={item.name} description={item.category} />
                  <div>{item.cost.toLocaleString()} VNĐ</div>
                </List.Item>
              )}
            />
            <div style={{ marginTop: 20, textAlign: 'right' }}>
              <Title level={4}>Tổng chi phí: {totalCost.toLocaleString()} VNĐ</Title>
            </div>
          </Card>
        </Col>

        {/* Cột Biểu đồ Ngân sách */}
        <Col xs={24} md={12}>
          <Card title="Phân bổ ngân sách">
            <Pie {...chartConfig} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}