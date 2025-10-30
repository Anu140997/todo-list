import { useState } from "react";
import type { Task } from "./TaskItem";
import TaskItem from "./TaskItem";
import { Empty, Input, Collapse, Tag, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const { Search } = Input;
const { Panel } = Collapse;
const { Text } = Typography;

type Props = {
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

export default function TaskList({ tasks, onDelete, onEdit }: Props) {
  const [query, setQuery] = useState("");

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  const inProgress = filteredTasks.filter((t) => t.status === "in-progress");
  const pending = filteredTasks.filter((t) => t.status === "pending");
  const completed = filteredTasks.filter((t) => t.status === "completed");

  return (
    <div className="task-list-container" style={{ padding: "1rem" }}>
      {/* Search bar */}
      <Search
        placeholder="Search To-Do"
        allowClear
        prefix={<SearchOutlined style={{ color: "#1890ff" }} />}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          marginBottom: 16,
          background: "#fff",
          borderRadius: 8,
        }}
      />

      {/* Accordion-style collapse for each task group */}
      <Collapse
        bordered={false}
        defaultActiveKey={["in-progress"]}
        expandIconPosition="end"
        style={{ background: "transparent" }}
      >
        {/* In Progress Section */}
        <Panel
          header={
            <Text strong>
              In Progress <Tag color="blue">{inProgress.length}</Tag>
            </Text>
          }
          key="in-progress"
          style={{ background: "#fff", borderRadius: 8 }}
        >
          {inProgress.length > 0 ? (
            inProgress.map((t) => (
              <TaskItem
                key={t.id}
                task={t}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))
          ) : (
            <Empty description="No in-progress tasks" />
          )}
        </Panel>

        {/* Pending Section */}
        <Panel
          header={
            <Text strong>
              Pending <Tag color="orange">{pending.length}</Tag>
            </Text>
          }
          key="pending"
          style={{ background: "#fff", borderRadius: 8 }}
        >
          {pending.length > 0 ? (
            pending.map((t) => (
              <TaskItem
                key={t.id}
                task={t}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))
          ) : (
            <Empty description="No pending tasks" />
          )}
        </Panel>

        {/* Completed Section */}
        <Panel
          header={
            <Text strong>
              Completed <Tag color="green">{completed.length}</Tag>
            </Text>
          }
          key="completed"
          style={{ background: "#fff", borderRadius: 8 }}
        >
          {completed.length > 0 ? (
            completed.map((t) => (
              <TaskItem
                key={t.id}
                task={t}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))
          ) : (
            <Empty description="No completed tasks" />
          )}
        </Panel>
      </Collapse>
    </div>
  );
}
