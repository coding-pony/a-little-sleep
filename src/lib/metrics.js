import { INTENSITY_META } from "../data/seeds";
import { formatDate, getLastNDays, isSameDate, timeHM, toDateKey } from "./date";

export function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

export function getMostFrequent(values) {
  if (!values.length) {
    return "";
  }

  const tally = new Map();
  values.forEach((value) => {
    tally.set(value, (tally.get(value) || 0) + 1);
  });

  return [...tally.entries()].sort((left, right) => right[1] - left[1])[0][0];
}

export function getTodayRecords(records) {
  const today = new Date();
  return records.filter((record) => isSameDate(new Date(record.startTime), today));
}

export function getChartUsageSecondsForDate(chartUsage, dateKey) {
  return chartUsage.find((item) => item.dateKey === dateKey)?.seconds || 0;
}

export function getDashboardStats(records, chartUsage) {
  const todayRecords = getTodayRecords(records);
  return {
    todayRecords,
    todayCount: todayRecords.length,
    todayDuration: sum(todayRecords.map((record) => record.durationMinutes)),
    todayLongest: todayRecords.reduce((max, record) => Math.max(max, record.durationMinutes), 0),
    chartSecondsToday: getChartUsageSecondsForDate(chartUsage, toDateKey(new Date())),
  };
}

export function buildInsights(todayRecords, chartSeconds) {
  const todayTotal = sum(todayRecords.map((record) => record.durationMinutes));
  const strongest = todayRecords.find((record) => record.intensity === "deep") || todayRecords[0];
  const scene = getMostFrequent(todayRecords.map((record) => record.sceneTag)) || "饭后";

  return [
    {
      title: "困意节律",
      description: todayRecords.length
        ? `今天共记录 ${todayRecords.length} 次瞌睡，总时长 ${todayTotal} 分钟，高频场景集中在${scene}。`
        : "当前没有记录，建议先从饭后或通勤场景开始手动补录。",
    },
    {
      title: "自动识别依据",
      description: strongest
        ? `本次原型会参考心率下降、HRV 变化、体动减少与静止时长。最近一段 ${INTENSITY_META[strongest.intensity].label} 困意的置信度为 ${strongest.detection.confidence}%。`
        : "自动识别模块准备接入 HealthKit / Health Connect。",
    },
    {
      title: "产品核心指标",
      description: `你今天在图表页停留了 ${chartSeconds} 秒。后续可以把图表交互和周报分享率联动起来，验证可视化是否真正提升留存。`,
    },
  ];
}

export function buildWeeklyBarData(records) {
  return getLastNDays(7).map((day) => ({
    date: day,
    value: records.filter((record) => isSameDate(new Date(record.startTime), day)).length,
  }));
}

export function buildIntensityData(records) {
  return Object.entries(
    records.reduce(
      (accumulator, record) => ({
        ...accumulator,
        [record.intensity]: accumulator[record.intensity] + 1,
      }),
      { light: 0, medium: 0, deep: 0 }
    )
  ).map(([key, value]) => ({ key, value }));
}

export function buildDurationTrendData(records) {
  return getLastNDays(14).map((day) => {
    const values = records
      .filter((record) => isSameDate(new Date(record.startTime), day))
      .map((record) => record.durationMinutes);

    return {
      date: day,
      value: values.length ? Math.round(sum(values) / values.length) : 0,
    };
  });
}

export function buildLeaderboard(records, socialLikes, settings) {
  const rankings = socialLikes.map((item) => ({ ...item }));
  const todayCount = getTodayRecords(records).length;
  const displayName = settings.anonymousMode ? settings.profile.alias : settings.profile.name;

  if (settings.leaderboardEnabled) {
    rankings.push({
      id: "self",
      name: settings.profile.name,
      maskedName: settings.profile.alias,
      score: todayCount,
      tagline: `${settings.profile.role} · ${settings.profile.source}`,
      summary: `今天共 ${todayCount} 次困意片段，已过滤具体时间点。`,
      likes: 0,
      displayName,
    });
  }

  return rankings
    .sort((left, right) => right.score - left.score)
    .slice(0, 6)
    .map((item) => ({
      ...item,
      displayName: settings.anonymousMode && item.id === "self" ? settings.profile.alias : item.name,
    }));
}

export function buildWeeklyReport(records) {
  const weekDays = getLastNDays(7);
  const weekRecords = records.filter((record) => weekDays.some((day) => isSameDate(new Date(record.startTime), day)));
  const totalMinutes = sum(weekRecords.map((record) => record.durationMinutes));
  const totalCount = weekRecords.length;
  const deepCount = weekRecords.filter((record) => record.intensity === "deep").length;
  const dominantScene = getMostFrequent(weekRecords.map((record) => record.sceneTag)) || "饭后";

  return [
    { label: "周内总次数", value: `${totalCount} 次` },
    { label: "周内总时长", value: `${totalMinutes} 分钟` },
    { label: "深度瞌睡", value: `${deepCount} 次` },
    { label: "高频场景", value: dominantScene },
  ];
}

export function getTimelineTooltip(record) {
  return `${timeHM(new Date(record.startTime))} ${INTENSITY_META[record.intensity].label} · ${record.sceneTag} · ${record.durationMinutes} 分钟`;
}

export function getChartTip(date, value, suffix) {
  return `${formatDate(date)} · ${value}${suffix}`;
}
