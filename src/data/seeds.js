export const STORAGE_KEY = "sleeplog-react-state";

export const INTENSITY_META = {
  light: { label: "轻度", color: "#59c6ff" },
  medium: { label: "中度", color: "#9b7bf2" },
  deep: { label: "深度", color: "#ff7b8f" },
};

export const WEEK_LABELS = ["日", "一", "二", "三", "四", "五", "六"];

export const SCENE_OPTIONS = ["饭后", "工作中", "通勤中", "自习时", "晚间补觉"];

export function createDefaultSettings() {
  return {
    theme: "dark",
    leaderboardEnabled: false,
    anonymousMode: true,
    profile: {
      name: "林见困",
      alias: "夜航员 214",
      role: "上班族",
      source: "Health Connect",
    },
  };
}

export function createDefaultState() {
  return {
    records: buildSeedRecords(),
    chartUsage: [],
    socialLikes: buildMockSocialUsers(),
    settings: createDefaultSettings(),
  };
}

export function simulateDetection(duration, intensity) {
  const base = { light: 68, medium: 81, deep: 92 }[intensity];
  return {
    heartRateDrop: Math.min(18, 6 + Math.round(duration * 0.28)),
    hrvDelta: Math.min(26, 4 + Math.round(duration * 0.32)),
    motionReduction: Math.min(96, 52 + duration),
    stillnessMinutes: Math.max(4, Math.round(duration * 0.8)),
    confidence: Math.min(99, base + Math.round(duration * 0.15)),
  };
}

export function buildSeedRecords() {
  const now = new Date();
  const templates = [
    [0, 13, 12, 12, "light", "饭后", "午饭后短暂犯困"],
    [0, 15, 34, 18, "medium", "工作中", "下午会议前专注力下滑"],
    [1, 12, 46, 10, "light", "饭后", "食堂回来有点恍惚"],
    [2, 17, 8, 22, "deep", "通勤中", "返程地铁上明显静止"],
    [3, 14, 16, 15, "medium", "自习时", "午后阅读时眼皮打架"],
    [4, 11, 42, 8, "light", "工作中", "任务切换间隙走神"],
    [5, 20, 5, 26, "deep", "晚间补觉", "回家后沙发补觉"],
    [6, 13, 28, 16, "medium", "饭后", "午饭后低能量"],
    [7, 16, 2, 14, "medium", "工作中", "长文档阅读中困意上升"],
    [8, 12, 19, 11, "light", "饭后", "饭后恢复偏慢"],
    [9, 18, 40, 24, "deep", "通勤中", "末班车上强困意"],
    [10, 15, 6, 17, "medium", "自习时", "晚课前疲劳"],
    [11, 13, 48, 9, "light", "饭后", "补录：午饭后短困"],
    [12, 14, 58, 13, "medium", "工作中", "补录：午后效率下降"],
  ];

  return templates.map(([offset, hour, minute, duration, intensity, sceneTag, note], index) => {
    const start = new Date(now);
    start.setHours(hour, minute, 0, 0);
    start.setDate(now.getDate() - offset);
    const end = new Date(start.getTime() + duration * 60 * 1000);

    return {
      id: crypto.randomUUID(),
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      durationMinutes: duration,
      intensity,
      sceneTag,
      note,
      sourceMode: index < 9 ? "auto" : "manual",
      recoveryTime: end.toISOString(),
      createdAt: start.toISOString(),
      updatedAt: start.toISOString(),
      detection: simulateDetection(duration, intensity),
    };
  });
}

export function buildMockSocialUsers() {
  return [
    {
      id: "u1",
      name: "午睡忍者",
      maskedName: "隐身犯困者 A",
      score: 5,
      tagline: "学生 · 最近 7 天稳定上榜",
      summary: "困意方差较小，属于高规律人群。",
      likes: 12,
    },
    {
      id: "u2",
      name: "通勤瞌睡王",
      maskedName: "匿名乘客 B",
      score: 4,
      tagline: "上班族 · 地铁段高频",
      summary: "深度瞌睡占比较高，但未暴露具体时间点。",
      likes: 8,
    },
    {
      id: "u3",
      name: "图书馆漂流者",
      maskedName: "匿名学伴 C",
      score: 3,
      tagline: "学生 · 自习场景集中",
      summary: "近一周平均单次时长 16 分钟。",
      likes: 5,
    },
  ];
}
