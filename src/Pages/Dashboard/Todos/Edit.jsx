import {
  Col,
  Row,
  Typography,
  Form,
  Input,
  Button,
  message,
  DatePicker,
  Select,
  Radio,
  Upload,
  Spin,
} from "antd";
import React, { useEffect, useState, useRef } from "react";
import { UploadOutlined } from "@ant-design/icons";
import { useParams, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { firestore } from "../../../Config/Firebase";

const { Title } = Typography;
const { Option } = Select;

const Edit = () => {
  const [form] = Form.useForm();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  
  // Destructure id directly from useParams
  const { id } = useParams();

  const messageApiRef = useRef(messageApi);
  useEffect(() => {
    messageApiRef.current = messageApi;
  }, [messageApi]);

  const uploadProps = {
    name: "file",
    action: "https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload",
    headers: { authorization: "authorization-text" },
    onChange(info) {
      if (info.file.status === "done") {
        messageApiRef.current.success(`${info.file.name} file uploaded successfully`);
      } else if (info.file.status === "error") {
        messageApiRef.current.error(`${info.file.name} file upload failed.`);
      }
    },
  };

  // ✅ FIXED: Using 'id' string instead of 'params' object to prevent form reset loops
  useEffect(() => {
    const fetchTodoFromFirebase = async () => {
      if (!id) {
        setIsPageLoading(false);
        return;
      }

      try {
        setIsPageLoading(true);
        const docRef = doc(firestore, "todos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const todo = docSnap.data();
          form.setFieldsValue({
            title: todo.title,
            location: todo.location,
            description: todo.description,
            fullName: todo.fullName,
            status: todo.status,
            visibility: todo.visibility,
            dueDate: todo.dueDate ? dayjs(todo.dueDate) : null,
          });
        } else {
          messageApiRef.current.error("Todo item not found in database!");
        }
      } catch (error) {
        console.error("Error fetching document:", error);
        messageApiRef.current.error("Failed to load todo data.");
      } finally {
        setIsPageLoading(false);
      }
    };

    fetchTodoFromFirebase();
  }, [id, form]); // Safely track id string and stable form instance

  const handleFinish = async (values) => {
    const trimmedTitle = values.title ? values.title.trim() : "";

    if (trimmedTitle.length < 3) {
      return messageApi.warning("Please enter a title longer than 3 characters");
    }

    setIsProcessing(true);

    try {
      if (!id) throw new Error("Missing document ID");
      const docRef = doc(firestore, "todos", id);

      await updateDoc(docRef, {
        title: trimmedTitle,
        location: values.location,
        description: values.description,
        status: values.status,
        visibility: values.visibility,
        fullName: values.fullName || "",
        dueDate: values.dueDate ? values.dueDate.format("YYYY-MM-DD HH:mm:ss") : null,
        updatedAt: new Date().getTime(),
      });

      messageApi.success("Todo has been successfully updated in Firebase");

      setTimeout(() => {
        navigate("/dashboard/all");
      }, 500);
    } catch (error) {
      console.error("Error updating document:", error);
      messageApi.error("Failed to update todo item in Firebase.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isPageLoading) {
    return (
      <main>
        {contextHolder}
        <div
          style={{
            minHeight: "60vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Spin size="large" tip="Loading todo data..." />
        </div>
      </main>
    );
  }

  return (
    <main>
      {contextHolder}
      <div className="container">
        <div className="card p-3 p-md-4 mx-auto" style={{ maxWidth: "500px" }}>
          <Title level={1} className="text-center mb-5">
            Update Todo
          </Title>

          <Form form={form} layout="vertical" onFinish={handleFinish}>
            <Row>
              <Col span={24}>
                <Form.Item
                  label="Todo Title"
                  name="title"
                  rules={[{ required: true, message: "Title is required!" }]}
                >
                  <Input size="large" placeholder="Enter the Title" />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label="Location"
                  name="location"
                  rules={[{ required: true, message: "Location is required!" }]}
                >
                  <Input size="large" placeholder="Enter the Todo location" />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label="Description"
                  name="description"
                  rules={[{ required: true, message: "Description is required!" }]}
                >
                  <Input.TextArea
                    placeholder="Enter the Todo description"
                    style={{ height: 100, resize: "none" }}
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label="Due Date"
                  name="dueDate"
                  rules={[{ required: true, message: "Date is required!" }]}
                >
                  <DatePicker
                    showTime
                    size="large"
                    className="w-100"
                    placeholder="Select due date"
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item label="Full Name :" name="fullName">
                  <Input
                    type="text"
                    size="large"
                    placeholder="Please Enter your name"
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label="Status"
                  name="status"
                  rules={[{ required: true, message: "Status is required!" }]}
                >
                  <Select size="large" placeholder="Select Status type">
                    <Option value="complete">Complete</Option>
                    <Option value="incomplete">Incomplete</Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item label="Visibility" name="visibility" required>
                  <Radio.Group
                    style={{
                      display: "flex",
                      gap: "100px",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Radio value="Public">Public 🌐</Radio>
                    <Radio value="Private">Private 🔒</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label="Upload your task pic (Optional)"
                  name="attachment"
                >
                  <Upload {...uploadProps}>
                    <Button icon={<UploadOutlined />}>Click to Upload</Button>
                  </Upload>
                </Form.Item>
              </Col>

              <Col span={24} className="d-flex gap-5 mt-3">
                <Button
                  block
                  type="primary"
                  size="large"
                  htmlType="submit"
                  loading={isProcessing}
                >
                  Save Changes
                </Button>
              </Col>
            </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Edit;