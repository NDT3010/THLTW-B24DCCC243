import { Layout, Menu } from 'antd';
import { Outlet, Link, useLocation } from 'umi';
import { DashboardOutlined, ProjectOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { TaskProvider } from '../context/TaskContext';

const { Header, Content } = Layout;

export default function AppLayout() {
  const location = useLocation();

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: <Link to="/dashboard">Dashboard</Link> },
    { key: '/board', icon: <ProjectOutlined />, label: <Link to="/board">Kanban Board</Link> },
    { key: '/list', icon: <UnorderedListOutlined />, label: <Link to="/list">Danh sách Task</Link> },
  ];

  return (
    <TaskProvider>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#fff', display: 'flex', alignItems: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', marginRight: '40px', color: '#1890ff' }}>
            My Kanban
          </div>
          <Menu mode="horizontal" selectedKeys={[location.pathname]} items={menuItems} style={{ flex: 1 }} />
        </Header>
        <Content style={{ padding: '24px 50px', background: '#f5f5f5' }}>
          <Outlet />
        </Content>
      </Layout>
    </TaskProvider>
  );
}