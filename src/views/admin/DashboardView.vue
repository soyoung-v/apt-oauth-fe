<template>
  <div>
    <h2 class="page-title">운영 현황</h2>
    <p class="page-desc">{{ today }} 기준</p>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label">주차 현황</div>
        <div class="stat-value">- <span class="stat-unit">/ - 대</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">승인 대기</div>
        <div class="stat-value warning">0 <span class="stat-unit">건</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">오늘 예약</div>
        <div class="stat-value">0 <span class="stat-unit">건</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">전체 세대</div>
        <div class="stat-value">- <span class="stat-unit">세대</span></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">방문차량 승인 대기</span>
      </div>
      <div class="card-body">
        <p class="empty-text">승인 대기 중인 방문차량이 없습니다</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const now = new Date()
const today = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`
</script>

<style scoped>
.page-title { font-size: 22px; font-weight: 700; color: #1A1A2E; margin: 0; }
.page-desc { font-size: 13px; color: #999; margin-top: 4px; margin-bottom: 24px; }
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
.stat-card {
  background: #fff; border-radius: 12px; padding: 20px;
  border: 1px solid #ECEEF3;
}
.stat-label { font-size: 12px; color: #999; margin-bottom: 8px; }
.stat-value { font-size: 26px; font-weight: 700; color: #1A1A2E; }
.stat-value.warning { color: #E05555; }
.stat-unit { font-size: 13px; font-weight: 400; color: #999; }
.card { background: #fff; border-radius: 12px; border: 1px solid #ECEEF3; }
.card-header {
  padding: 16px 20px; border-bottom: 1px solid #F3F4F8;
  display: flex; justify-content: space-between; align-items: center;
}
.card-title { font-size: 14px; font-weight: 600; color: #333; }
.card-body { padding: 20px; }
.empty-text { font-size: 13px; color: #ccc; text-align: center; margin: 20px 0; }
</style>
