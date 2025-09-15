import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ children, open, onClose }) {
  const dialog = useRef();
 useEffect(() => {
  const modal = dialog.current;
  if (open) {
    if (!modal.open) {
      modal.showModal();
    }
  } else {
    if (modal.open) {
      modal.close();
    }
  }
}, [open]);

  

  return createPortal(
    <dialog className="modal" ref={dialog} open={open} onClose={onClose}>
      {open ? children:null}
    </dialog>,
    document.getElementById('modal')
  );
};
