import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: '/', component: 'index' }, // Trang index điều hướng
    { path: '/dashboard', component: 'dashboard' }, // Thêm khai báo này
    { path: '/board', component: 'board' },
    { path: '/list', component: 'list' },
  ],
  npmClient: 'npm',
  utoopack: {},
});
