import { Card, Col, Row, Statistic } from 'antd';
import moment from 'moment';
import { useTaskContext } from '../context/TaskContext';

export default function Dashboard() {
  const { tasks } = useTaskContext();

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'DONE').length;
  const overdue = tasks.filter(t => t.status !== 'DONE' && moment(t.deadline).isBefore(moment(), 'day')).length;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Card><Statistic title="Tổng số Task" value={total} /></Card>
      </Col>
      <Col span={8}>
        <Card><Statistic title="Đã hoàn thành" value={completed} valueStyle={{ color: '#3f8600' }} /></Card>
      </Col>
      <Col span={8}>
        <Card><Statistic title="Quá hạn" value={overdue} valueStyle={{ color: '#cf1322' }} /></Card>
      </Col>
    </Row>
  );
}