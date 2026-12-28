const InformationModal = ({ isOpen, onClose, children }:any) => {
  if (!isOpen) return null;

  return (
    <div className="modal-window-background" onClick={onClose}>

      <div className="modal-window">

        {children}
        
      </div>
      
    </div>
  );
};



export default InformationModal;