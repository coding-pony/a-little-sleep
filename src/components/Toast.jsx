function Toast({ open, message, onUndo, showUndo }) {
  if (!open) {
    return null;
  }

  return (
    <div className="toast">
      <span>{message}</span>
      {showUndo && (
        <button onClick={onUndo} type="button">
          撤销
        </button>
      )}
    </div>
  );
}

export default Toast;
