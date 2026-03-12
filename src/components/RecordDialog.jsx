import { useEffect, useMemo, useRef, useState } from "react";
import { SCENE_OPTIONS } from "../data/seeds";
import { buildRecordPayload } from "../features/records/buildRecordPayload";
import { toDatetimeLocal } from "../lib/date";

function createInitialFormState(record) {
  if (record) {
    return {
      startTime: toDatetimeLocal(record.startTime),
      duration: record.durationMinutes,
      intensity: record.intensity,
      sceneTag: record.sceneTag,
      note: record.note || "",
    };
  }

  return {
    startTime: toDatetimeLocal(new Date()),
    duration: 18,
    intensity: "light",
    sceneTag: SCENE_OPTIONS[0],
    note: "",
  };
}

function RecordDialog({ open, record, onClose, onSave }) {
  const dialogRef = useRef(null);
  const [formState, setFormState] = useState(createInitialFormState(record));

  const title = useMemo(() => (record ? "编辑瞌睡记录" : "新增瞌睡记录"), [record]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return undefined;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }

    return undefined;
  }, [open]);

  function updateField(field, value) {
    setFormState((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const payload = buildRecordPayload(formState);
    if (!payload) {
      return;
    }
    onSave(payload);
  }

  return (
    <dialog className="record-dialog" onCancel={onClose} ref={dialogRef}>
      <form className="dialog-card" method="dialog" onSubmit={handleSubmit}>
        <div className="dialog-header">
          <div>
            <p className="eyebrow">Record Editor</p>
            <h3>{title}</h3>
          </div>
          <button aria-label="关闭" className="icon-btn" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <label>
          <span>开始时间</span>
          <input
            onChange={(event) => updateField("startTime", event.target.value)}
            required
            type="datetime-local"
            value={formState.startTime}
          />
        </label>

        <label>
          <span>持续时长（分钟）</span>
          <input
            max="240"
            min="1"
            onChange={(event) => updateField("duration", event.target.value)}
            required
            type="number"
            value={formState.duration}
          />
        </label>

        <label>
          <span>强度等级</span>
          <select onChange={(event) => updateField("intensity", event.target.value)} value={formState.intensity}>
            <option value="light">轻度</option>
            <option value="medium">中度</option>
            <option value="deep">深度</option>
          </select>
        </label>

        <label>
          <span>场景标签</span>
          <select onChange={(event) => updateField("sceneTag", event.target.value)} value={formState.sceneTag}>
            {SCENE_OPTIONS.map((scene) => (
              <option key={scene} value={scene}>
                {scene}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>备注</span>
          <textarea
            onChange={(event) => updateField("note", event.target.value)}
            placeholder="可选，补充原因或状态"
            rows="3"
            value={formState.note}
          />
        </label>

        <div className="dialog-actions">
          <button className="secondary-btn" onClick={onClose} type="button">
            取消
          </button>
          <button className="primary-btn" type="submit">
            保存记录
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default RecordDialog;
