import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, message } from "antd";
import axios from "axios";

const Admin = () => {
  const [submissions, setSubmissions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios
      .get("http://localhost:3000/User")
      .then((res) => {
        setSubmissions(res.data.map((item) => ({ ...item, key: item.id })));
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3000/User/${id}`)
      .then(() => {
        message.success("Deleted successfully!");
        fetchData();
      })
      .catch(() => message.error("Failed to delete"));
  };

  const handleEdit = (record) => {
    setEditing(record);
    form.setFieldsValue(record.personal); // fill modal form with personal info
  };

  const handleUpdate = () => {
    form
      .validateFields()
      .then((values) => {
        axios
          .patch(`http://localhost:3000/User/${editing.id}`, {
            personal: values,
          })
          .then(() => {
            message.success("Updated successfully!");
            setEditing(null);
            fetchData();
          })
          .catch(() => message.error("Failed to update"));
      })
      .catch(() => {});
  };

  const columns = [
    { title: "Name", dataIndex: ["personal", "name"], key: "name" },
    { title: "Email", dataIndex: ["personal", "email"], key: "email" },
    { title: "Phone", dataIndex: ["personal", "phone"], key: "phone" },
    { title: "Age", dataIndex: ["personal", "age"], key: "age" },
    { title: "Theme", dataIndex: ["prefs", "themePref"], key: "themePref" },
    { title: "Budget", dataIndex: ["prefs", "budget"], key: "budget" },
    {
      title: "Interests",
      dataIndex: ["prefs", "interests"],
      key: "interests",
      render: (ints) => (ints?.length ? ints.join(", ") : "None"),
    },
    {
      title: "Notifications",
      dataIndex: ["prefs", "notifications"],
      key: "notifications",
      render: (notifs) =>
        notifs
          ? Object.entries(notifs)
              .filter(([_, v]) => v)
              .map(([k]) => k)
              .join(", ") || "None"
          : "None",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <>
          <Button
            type="primary"
            className="me-2"
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      <h2 className="text-center mt-5 fw-bold">Submitted Forms</h2>

      <div className="container mt-3">
        <Table
          columns={columns}
          dataSource={submissions}
          bordered
          pagination={{ pageSize: 5 }}
        />
      </div>

      {/* Modal for editing */}
      <Modal
        title="Edit Personal Info"
        visible={!!editing}
        onOk={handleUpdate}
        onCancel={() => setEditing(null)}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[
              { required: true, message: "Name is required" },
              { pattern: /^[A-Za-z ]+$/, message: "Name must be alphabet only" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ type: "email", required: true, message: "Valid email required" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Phone"
            rules={[
              { required: true, message: "Phone required" },
              { pattern: /^\d{10,}$/, message: "Valid phone number required" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="age"
            label="Age"
            rules={[{ required: true, message: "Age required" }]}
          >
            <Input type="number" min={1} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default Admin;
