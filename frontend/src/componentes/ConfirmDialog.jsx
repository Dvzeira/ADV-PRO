import { useState, useEffect } from "react";

export default function ConfirmDialog() {
  const [state, setState] = useState(null);

  useEffect(() => {
    function handler(e) {
      setState({ msg: e.detail.msg, resolve: e.detail.resolve });
    }
    window.addEventListener("app:confirm", handler);
    return () => window.removeEventListener("app:confirm", handler);
  }, []);

  if (!state) return null;

  function confirm() {
    state.resolve(true);
    setState(null);
  }

  function cancel() {
    state.resolve(false);
    setState(null);
  }

  return (
    <div className="modal-backdrop" onClick={cancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">⚠</div>
        <p className="modal-msg">{state.msg}</p>
        <div className="modal-actions">
          <button className="btn-ghost" onClick={cancel}>Cancelar</button>
          <button className="btn-danger" onClick={confirm}>Confirmar</button>
        </div>
      </div>
    </div>
  );
}
