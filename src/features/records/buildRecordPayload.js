export function buildRecordPayload(formState) {
  const startTime = new Date(formState.startTime);
  const durationMinutes = Number(formState.duration);

  if (Number.isNaN(startTime.getTime()) || durationMinutes <= 0) {
    return null;
  }

  const endTime = new Date(startTime.getTime() + durationMinutes * 60 * 1000);

  return {
    startTime: startTime.toISOString(),
    endTime: endTime.toISOString(),
    durationMinutes,
    intensity: formState.intensity,
    sceneTag: formState.sceneTag,
    note: formState.note.trim(),
    recoveryTime: endTime.toISOString(),
  };
}
