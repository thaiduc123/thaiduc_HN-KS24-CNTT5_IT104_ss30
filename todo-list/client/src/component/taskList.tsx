import { useEffect, useState } from "react";
import axios from "axios";
import TaskInput from "./input";
import DeleteModal from "./delete";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const fetchTasks = async () => {
    const res = await axios.get<Task[]>("http://localhost:3000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const confirmDelete = (task: Task) => {
    setTaskToDelete(task);
    setShowModal(true);
  };

  const handleDelete = async () => {
    if (taskToDelete) {
      await axios.delete(`http://localhost:3000/tasks/${taskToDelete.id}`);
      setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
    }
    setShowModal(false);
    setTaskToDelete(null);
  };
  const toggleCompleted = async (task: Task) => {
    const updated = { ...task, completed: !task.completed };
    await axios.put(`http://localhost:3000/tasks/${task.id}`, updated);
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? updated : t))
    );
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2 style={{ textAlign: "center" }}>Quản lý công việc</h2>
      <TaskInput onTaskAdded={fetchTasks} />

      <div style={{ maxHeight: "200px", overflowY: "auto" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderRadius: "5px",
              border: "1px solid #ebebebff",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <div>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleCompleted(task)}
              />
              <span
                style={{
                  marginLeft: "8px",
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.title}
              </span>
            </div>
            <button
              onClick={() => confirmDelete(task)}
              style={{
                backgroundColor: "red",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Xóa
            </button>
          </div>
        ))}
      </div>

      <DeleteModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleDelete}
        taskTitle={taskToDelete?.title}
      />
    </div>
  );
}

export default TaskList;
