// ============================================================================
// CẤU HÌNH CHẤM ĐIỂM AI — SPEAKING PART 02 (B1 LEVEL) — TRỢ LÝ MISS NGUYỆT
// Dùng chung hạ tầng Supabase Edge Function `swift-worker` & Trang duyệt bài GV
// Dải test_id riêng cho Part 02 B1: 901..949 (không trùng Mock 1..299 hay Part 1 301..899)
// ============================================================================
window.VSTEP_SPEAKING_GRADER_CONFIG = {
  url: "https://fgovkepicbypvjvpcvvh.supabase.co",
  anonKey: "sb_publishable_J7qL3xx5El3vdZSANHz2tw_8olX8ejq",
  edgeFunctionName: "swift-worker",
  targetLevel: "B1",
  siteLabel: "Speaking Part 02 (B1)",
  testIdMin: 901,
  testIdMax: 949,
  part2QuotaRangeMin: 901,
  part2QuotaRangeMax: 999,
  dailyLimit: 2,
  releaseDelayHours: 4,
  teacherPageUrl: "https://englishwithmsnguyet-dev.github.io/vstepspeakingmocktests/teacher-grading.html"
};
