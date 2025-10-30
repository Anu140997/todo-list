// components/AddTaskForm.tsx
import { Form, Input, Button, Select } from "antd";
import type { Task } from "./TaskItem";

type FormValues = {
  title: string;
  description?: string;
  status?: "pending" | "in-progress" | "completed"; // ✅ add this
};

type Props = {
  title: string;
  task?: Task;
  onFinish: (values: FormValues) => void;
  onCancel?: () => void;
};

export default function AddTaskForm({ task, onFinish, onCancel }: Props) {
  const [form] = Form.useForm<FormValues>();

  const handleFinish = (values: FormValues) => {
    const title = values.title.trim();
    const description = values.description?.trim() || "";
    if (!title) return;

    const payload: FormValues = { title, description };
    if (task) payload.status = values.status;

    onFinish(payload);
    form.resetFields();
  };

  return (
    <div className="add-task-form">
      <Form
        form={form}
        layout="vertical"
        initialValues={task || { title: "", description: "", status: "pending" }}
        onFinish={handleFinish}
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Please enter a title" }]}
        >
          <Input placeholder="Enter task title" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "Please enter description" }]}
        >
          <Input.TextArea placeholder="Enter task description" rows={4} />
        </Form.Item>

        {task && (
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select a status" }]}
          >
            <Select placeholder="Select task status">
              <Select.Option value="pending">Pending</Select.Option>
              <Select.Option value="in-progress">In Progress</Select.Option>
              <Select.Option value="completed">Completed</Select.Option>
            </Select>
          </Form.Item>
        )}

        <div className="form-actions">
          <Button className="cancel-btn" onClick={onCancel}>
            Cancel
          </Button>
          <Button className="add-btn" type="primary" htmlType="submit">
            {task ? "Update" : "Add"}
          </Button>
        </div>
      </Form>
    </div>
  );
}
