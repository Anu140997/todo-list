import "./App.css";
import { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import type { Task as TTask } from "./components/TaskItem";
import AddTaskForm from "./components/AddTaskForm";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Row, Col, message } from "antd";

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}



function App() {
  const [tasks, setTasks] = useState<TTask[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title: string, description?: string) {
    setTasks((t) => [
      {
        id: makeId(),
        title,
        description,
        status: "pending",
        date: new Date().toDateString(),
      },
      ...t,
    ]);
  }


  function remove(id: string) {
    setTasks((s) => s.filter((t) => t.id !== id));
  }

  function updateFull(
    id: string,
    payload: { title: string; description?: string; status: TTask["status"] }
  ) {
    setTasks((s) =>
      s.map((t) =>
        t.id === id
          ? {
              ...t,
              title: payload.title,
              description: payload.description,
              status: payload.status,
            }
          : t
      )
    );
  }

  const [view, setView] = useState<"list" | "add" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);

  const pageTitle =
    view === "list"
      ? "Task List"
      : view === "add"
      ? "Add New Task"
      : "Edit Task";

  return (
    <Row justify="center">
      <Col span={24} style={{ textAlign: "center" }}>
        <div className="todo-app" role="application" aria-label="Todo App">
          <div className="todo-header">
            <ArrowLeftOutlined
              className="back-icon"
              onClick={() => setView("list")}
            />
            <h2>{pageTitle}</h2>
          </div>

          {view === "list" ? (
            <>
              <TaskList
                tasks={tasks}
                onDelete={remove}
                onEdit={(id) => {
                  setEditingId(id);
                  setView("edit");
                }}
              />

              <button
                className="fab"
                aria-label="Add task"
                onClick={() => setView("add")}
              >
                +
              </button>
            </>
          ) : view === "add" ? (
            <AddTaskForm
              title="Add New Task"
              onFinish={(values) => {
                addTask(values.title, values.description);
                message.success("Task added successfully!");
                setView("list");
              }}
              onCancel={() => setView("list")}
            />
          ) : (
            editingId && (
              <AddTaskForm
                title="Edit Task"
                task={tasks.find((t) => t.id === editingId)!}
                onFinish={(values) => {
                  updateFull(editingId, {
                    title: values.title,
                    description: values.description,
                    status: values.status!,
                  });
                  message.success("Task updated successfully!");
                  setView("list");
                  setEditingId(null);
                }}
                onCancel={() => {
                  setView("list");
                  setEditingId(null);
                }}
              />
            )
          )}
        </div>
      </Col>
    </Row>
  );
}

export default App;
