// components/TaskItem.tsx
import { Button } from "antd";
import {EditOutlined, DeleteOutlined } from "@ant-design/icons";

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  date: string;
};


type Props = {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "in-progress":
      return "#FFB03C";
    case "completed":
      return "#368A04";
    default:
      return "#DDDDDDDD";
  }
};

export default function TaskItem({ task, onDelete, onEdit }: Props) {
  return (
    <div
      className={`task-item ${task.status === "completed" ? "completed" : ""}`}
    >
      <span
        style={{
          borderRadius: "50%",
          color: "#034EA2",
          fontSize: "16px",
          border: "2px solid #034EA2",
          padding: "5px 10px",
          marginRight: "10px",
        }}
      >
        {task.title.charAt(0).toUpperCase()}
      </span>
      <div className="task-content">
        <span className="task-title">{task.title}</span>
        {task.description && <p className="task-desc">{task.description} </p>}
        <p className="task-date">{task.date}</p>
      </div>

      <div className="task-actions">
        <div>
          <p
            className="progress-color"
            style={
              {
                "--dot-color": getStatusColor(task.status),
              } as React.CSSProperties
            }
          >
            {task.status}
          </p>
          {task.status !== "completed" && (
            <>
              <Button
                className="border-none"
                icon={<EditOutlined />}
                onClick={() => onEdit(task.id)}
              />
              <Button
                className="border-none"
                icon={<DeleteOutlined style={{ color: "red" }} />}
                onClick={() => onDelete(task.id)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
