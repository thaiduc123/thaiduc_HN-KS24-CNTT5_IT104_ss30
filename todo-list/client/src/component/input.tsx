import { useState } from "react";
import axios from "axios";

type TaskInputProps = {
  onTaskAdded: () => void;
};

function TaskInput({ onTaskAdded }: TaskInputProps) {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post("http://localhost:3000/tasks", {
      title: title.trim(),
      completed: false,
    });

    setTitle("");
    onTaskAdded();
  };

  return (
    <div
      style={{
        marginBottom: "20px",
        boxShadow: " 5px 5px 5px 10px #e7e7e7ff",
        height: "100px",
        display: "flex",
        flexDirection: "column",
        padding: "15px",
        borderRadius: "5px",
      }}
    >
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "347px",
          padding: "10px",
          marginBottom: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          fontSize: "14px",
        }}
      />
      <button
        onClick={addTask}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#2563eb",
          color: "#fff",
          fontSize: "14px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Thêm công việc
      </button>
    </div>
  );
}

export default TaskInput;
