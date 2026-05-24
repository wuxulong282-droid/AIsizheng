/**
 * 青思伴学 - 平台模拟数据
 * 用于数据驾驶舱展示
 */

const mockStats = {
  // AI 服务核心数据
  aiServices: 12846,
  redResources: 356,
  volunteerHours: 8920,
  studentsHelped: 5632,
  emotionalAlerts: 128,
  platformActive: 89,

  // 服务覆盖
  coverage: {
    schools: 36,
    provinces: 12,
    teachers: 268,
    courses: 156,
  },

  // 情绪健康
  emotionalHealth: {
    monthlyConsultations: 386,
    resolvedAlerts: 98,
    crisisReferrals: 12,
    ongoingFollowup: 18,
  },
};

module.exports = mockStats;
