type DeleteModalProps = {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
  taskTitle?: string; 
};

function DeleteModal({ show, onClose, onConfirm, taskTitle }: DeleteModalProps) {
  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          width: "300px",
          textAlign: "center",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Xác nhận xóa</h3>
        <p style={{ marginBottom: "20px" }}>
          Bạn có chắc chắn muốn xóa công việc{" "}
          <strong>{taskTitle || "này"}</strong>?
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 16px",
              background: "#ccc",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Hủy
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: "8px 16px",
              background: "red",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
