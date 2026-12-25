import { createPortal } from "react-dom";
import s from "./Modal.module.css";
import { useEffect } from "react";

const modalRoot = document.querySelector("#modal-root");

export default function Modal({ children, onClose }) {
  useEffect(() => {
    const handleKeyDown = event => {
        if (event.code === "Escape") onClose()
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
        window.removeEventListener("keydown", handleKeyDown)
    }
  }, [onClose]);

  const handleBackdropClick = (event) => {
    if ((event.currentTarget = event.target)) onClose();
  };

  return createPortal(
    <div className={s.backdrop} onClick={handleBackdropClick}>
      <div className={s.content}>{children}</div>
    </div>,
    modalRoot,
  );
}
