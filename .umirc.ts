import { defineConfig } from 'umi';

export default defineConfig({
  plugins: [
    '@umijs/plugins/dist/antd',
    '@umijs/plugins/dist/layout',
  ],
  
  antd: {},
  layout: {
    title: 'Fitness Tracker', 
    locale: false,
  },
  
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/dashboard', name: 'Trang chủ', icon: 'dashboard', component: './Dashboard' },
    { path: '/workouts', name: 'Nhật ký tập luyện', icon: 'calendar', component: './WorkoutLog' },
    { path: '/metrics', name: 'Chỉ số sức khỏe', icon: 'lineChart', component: './HealthMetrics' },
    { path: '/goals', name: 'Quản lý mục tiêu', icon: 'target', component: './Goals' },
    { path: '/library', name: 'Thư viện bài tập', icon: 'book', component: './Library' },
  ],
});