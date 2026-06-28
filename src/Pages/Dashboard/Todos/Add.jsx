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
} from "antd";
import React, { useState } from "react";
import { UploadOutlined } from "@ant-design/icons";
import { useAuth } from "@/Context/Auth";

const { Title } = Typography;
const { Option } = Select;
import { collection, addDoc, setDoc, doc } from "firebase/firestore"; 
import { firestore } from "../../../Config/Firebase";

const Add = () => {
  // Form.useForm(): Yeh Ant Design ka custom hook hai jo form ke instance ko control karta hai (e.g., fields submit karna, clear/reset karna). Ab aapko har input ke liye alag se useState ki zaroorat nahi parti.
  const [form] = Form.useForm();

  // message.useMessage(): AntD ki recommend-karda dynamic notification api hai. Yeh screen par success, warning, ya error alerts show karne ke kaam aati hai "ye upload file k code k sath ha"
  const [messageApi, contextHolder] = message.useMessage();

  // isProcessing: Submit button par loader animate karne ke liye boolean state hai.
  const [isProcessing, setIsProcessing] = useState(false);

  // user: Context se current user data nikaala ja raha hai "ye custom hook bani globally".
  const { user } = useAuth();

  // Upload configuration props "pic upload karne k leye ANTD ka apna code"
  const uploadProps = {
    name: "file",
    action: "https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload",
    headers: {
      authorization: "authorization-text",
    },
    onChange(info) {
      if (info.file.status === "done") {
        messageApi.success(`${info.file.name} file uploaded successfully`);
      } else if (info.file.status === "error") {
        messageApi.error(`${info.file.name} file upload failed.`);
      }
    },
  };

  // values: Jab AntD Form validate ho kar sahi submit hoga, toh automatic saare fields ka data is values object ke andar mil jayega.
  // Ant Design Form onFinish handles validation automatically based on 'rules'
  const handleFinish = async(values) => {
    const trimmedTitle = values.title.trim();

    // Validation: Title ke aage-piche se faltu spaces khatam kiye, aur check kiya ke title minimum 3 characters ka ho. Agar chota hai, toh execution wahin ruk jayegi aur warning show hogi.
    if (trimmedTitle.length < 3) {
      return messageApi.warning(
        "Please enter a title longer than 3 characters",
      );
    }

    setIsProcessing(true);

    // Construct the todo item safely
    const todo = {
      id: window.getRandomId(),
      title: trimmedTitle,
      location: values.location,
      description: values.description,

      status: values.status, // converts to boolean status: Agar user ne drop-down se "complete" select kiya, toh boolean true save hoga, warna false.

      dueDate: values.dueDate
        ? values.dueDate.format("YYYY-MM-DD HH:mm:ss")
        : null, //dueDate: AntD DatePicker se milne wale object ko string format (YYYY-MM-DD HH:mm:ss) mein convert kiya ja raha hai.

      visibility: values.visibility,
      fullName: values.fullName,
      createdAt: new Date().getTime(),
    };

    //     import { collection, addDoc } from "firebase/firestore";

    // try {
    //   const docRef = await addDoc(collection(db, "users"), {
    //     first: "Ada",
    //     last: "Lovelace",
    //     born: 1815
    //   });
    //   console.log("Document written with ID: ", docRef.id);
    // } catch (e) {
    //   console.error("Error adding document: ", e);
    // }



try {
//  await addDoc(collection(firestore, "todos"), todo);

 await setDoc(doc(firestore, "todos", todo.id), todo);
  messageApi.success("A new Todo has been successfully added");
} catch (e) {
  console.error("Error adding document: ", e);
  messageApi.error("Failed to save todo item.");
}finally{
  setIsProcessing(false);
}


    // try {
    //   const todos = JSON.parse(localStorage.getItem("todos")) || [];
    //   todos.push(todo);

    //   // Fixed: Changed from location.getItem to localStorage.setItem
    //   localStorage.setItem("todos", JSON.stringify(todos));

    //   messageApi.success("A new Todo has been successfully added");
    //   form.resetFields(); // Reset form on success
    // } catch (error) {
    //   messageApi.error("Failed to save todo item.");
    // } finally {
    //   setIsProcessing(false);
    // }


  };

  return (
    <main>
      {contextHolder}
      {/* ye upload pic karne ka code ha AntD ka or is ko hamesha top per lekh te ha */}

      <div className="container">
        <div className="card p-3 p-md-4 mx-auto" style={{ maxWidth: "500px" }}>
          <Title level={1} className="text-center mb-5">
            Todos
          </Title>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            initialValues={{ visibility: "Public", status: "incomplete" }}
          >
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
                  rules={[
                    { required: true, message: "Description is required!" },
                  ]}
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
                  <Input className="text-capitalize"
                    type="text"
                    size="large"
                    placeholder="Please Enter your name "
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
                  Add
                </Button>
              </Col>
            </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Add;
