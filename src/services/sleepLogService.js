import { createDefaultState, simulateDetection } from "../data/seeds";
import { sortRecords, toDateKey } from "../lib/date";
import { saveStoredState } from "../lib/storage";

function withPersistence(nextState) {
  saveStoredState(nextState);
  return nextState;
}

export function resetDemoData(currentState) {
  const nextState = {
    ...createDefaultState(),
    settings: currentState.settings,
  };
  return withPersistence(nextState);
}

export function updateSettings(currentState, partialSettings) {
  const nextState = {
    ...currentState,
    settings: {
      ...currentState.settings,
      ...partialSettings,
      profile: {
        ...currentState.settings.profile,
        ...(partialSettings.profile || {}),
      },
    },
  };
  return withPersistence(nextState);
}

export function upsertRecord(currentState, payload, existingId) {
  const nextRecord = {
    ...payload,
    detection: simulateDetection(payload.durationMinutes, payload.intensity),
  };

  const nextRecords = existingId
    ? currentState.records.map((record) =>
        record.id === existingId ? { ...record, ...nextRecord, updatedAt: new Date().toISOString() } : record
      )
    : [
        {
          ...nextRecord,
          id: crypto.randomUUID(),
          sourceMode: "manual",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...currentState.records,
      ];

  const nextState = {
    ...currentState,
    records: sortRecords(nextRecords),
  };

  return withPersistence(nextState);
}

export function deleteRecordById(currentState, recordId) {
  const index = currentState.records.findIndex((record) => record.id === recordId);
  if (index === -1) {
    return { nextState: currentState, removedRecord: null };
  }

  const nextRecords = currentState.records.slice();
  const [removedRecord] = nextRecords.splice(index, 1);
  const nextState = withPersistence({
    ...currentState,
    records: nextRecords,
  });

  return { nextState, removedRecord };
}

export function restoreRecord(currentState, record) {
  const nextState = {
    ...currentState,
    records: sortRecords([...currentState.records, record]),
  };
  return withPersistence(nextState);
}

export function addChartUsageSeconds(currentState, seconds) {
  const dateKey = toDateKey(new Date());
  const currentEntry = currentState.chartUsage.find((entry) => entry.dateKey === dateKey);
  const nextChartUsage = currentEntry
    ? currentState.chartUsage.map((entry) =>
        entry.dateKey === dateKey ? { ...entry, seconds: entry.seconds + seconds } : entry
      )
    : [...currentState.chartUsage, { dateKey, seconds }];

  return withPersistence({
    ...currentState,
    chartUsage: nextChartUsage,
  });
}

export function incrementLike(currentState, userId) {
  const nextState = {
    ...currentState,
    socialLikes: currentState.socialLikes.map((entry) =>
      entry.id === userId ? { ...entry, likes: entry.likes + 1 } : entry
    ),
  };
  return withPersistence(nextState);
}
