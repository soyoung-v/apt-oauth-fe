import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// 공통 페이지
import LandingView from '@/views/LandingView.vue'
import ResidentLoginView from '@/views/auth/ResidentLoginView.vue'
import AdminLoginView from '@/views/auth/AdminLoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'
import OAuth2CallbackView from '@/views/auth/OAuth2CallbackView.vue'

// 입주민 페이지
import ResidentLayout from '@/components/layout/ResidentLayout.vue'
import ResidentDashboard from '@/views/resident/DashboardView.vue'

// 관리자 페이지
import AdminLayout from '@/components/layout/AdminLayout.vue'
import AdminDashboard from '@/views/admin/DashboardView.vue'

const routes = [
  // 랜딩 페이지 (입주민 / 관리자 선택)
  { path: '/', name: 'Landing', component: LandingView },

  // 로그인 (입주민 / 관리자 분리)
  { path: '/resident/login', name: 'ResidentLogin', component: ResidentLoginView },
  { path: '/admin/login', name: 'AdminLogin', component: AdminLoginView },
  { path: '/register', name: 'Register', component: RegisterView },
  { path: '/oauth2/callback', name: 'OAuth2Callback', component: OAuth2CallbackView },

  // 기존 /login 접근 시 랜딩으로
  { path: '/login', redirect: '/' },

  // 입주민 페이지
  {
    path: '/resident',
    component: ResidentLayout,
    meta: { requiresAuth: true, role: 'RESIDENT' },
    children: [
      { path: 'dashboard', name: 'ResidentDashboard', component: ResidentDashboard },
      // 각자 담당 페이지를 여기에 추가
    ]
  },

  // 관리자 페이지
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, role: 'ADMIN' },
    children: [
      { path: 'dashboard', name: 'AdminDashboard', component: AdminDashboard },
      // 각자 담당 페이지를 여기에 추가
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 라우팅 가드 (로그인 체크 + role 분기)
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // 새로고침 시 로그인 상태 복원
  if (!auth.isLoggedIn && to.meta.requiresAuth) {
    await auth.fetchMe()
  }

  // 인증 필요한 페이지인데 로그인 안 됨
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    if (to.meta.role === 'ADMIN') return '/admin/login'
    return '/resident/login'
  }

  // role 체크 (입주민이 관리자 페이지 접근 시 차단)
  if (to.meta.role && auth.user?.role !== to.meta.role) {
    if (auth.user?.role === 'ADMIN') return '/admin/dashboard'
    return '/resident/dashboard'
  }
})

export default router
