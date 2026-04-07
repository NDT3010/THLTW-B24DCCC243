import { defineConfig } from 'umi';

export default defineConfig({
  routes: [
    { path: '/', component: 'index', title: 'Trang chủ - Khám phá' },
    { path: '/plan', component: 'plan', title: 'Lịch trình & Ngân sách' },
    { path: '/admin', component: 'admin', title: 'Quản trị viên' },
  ],
  npmClient: 'npm',
});