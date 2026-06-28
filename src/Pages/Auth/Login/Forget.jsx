import { Col, Row, Typography, Form, Input, Button, message, ColorPicker } from "antd";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/Context/Auth"; 
import { auth } from "@/Config/Firebase";
import { sendPasswordResetEmail } from "firebase/auth"; 

const { Title } = Typography;

const Forget = () => {
  const navigate = useNavigate();
  const { isAppLoading } = useAuth(); 

  const [backgroundColor, setBackgroundColor] = useState("#1d3557");
  const [isProcessing, setIsProcessing] = useState(false);
  const [email, setEmail] = useState("");

  // تمام فائر بیس لاجک اب اس ایک فنکشن کے اندر ہے
  const handleSubmit = (values) => {
    // values.email خودکار طور پر Ant Design فارم سے مل جائے گا
    const userEmail = values.email || email;

    if (!userEmail) {
      return message.error("Please enter your email address");
    }

    setIsProcessing(true);

    sendPasswordResetEmail(auth, userEmail)
      .then(() => {
        message.success("Password reset email sent successfully!");
        setIsProcessing(false);
        navigate("/auth/login"); // ای میل جانے کے بعد لاگ ان پیج پر بھیج دیں
      })
      .catch((error) => {
        console.error(error);
        message.error("Something went wrong. Please try again.");
        setIsProcessing(false);
      });
  };

  // if (isAppLoading) {
  //   return <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
  // }

  return (
    <main className="auth" >
      <div className="container">
        <div className="card p-3 rounded-4 mx-auto" >
          <Title level={1} className="text-center">Reset Password</Title>
          <div className="d-flex gap-2 justify-content-center flex-column" >
            <div className="d-flex gap-2 flex-row">
              <Title level={5}>Remember password?</Title>
              <Link to='/auth/login' className="text-info text-decoration-none mb-3">Login</Link>
            </div>
          </div>
          
          {/* Ant Design فارم میں onFinish استعمال کرنا بہترین طریقہ ہے */}
          <Form layout="vertical" onFinish={handleSubmit}>
            <Row>
              <Col span={24}>
                {/* Ant Design کے رولز (rules) ویلیڈیشن کے لیے بہترین ہیں */}
                <Form.Item 
                  label="Email :" 
                  name="email" 
                  rules={[
                    { required: true, message: 'Please input your email!' },
                    { type: 'email', message: 'Please enter a valid email!' }
                  ]}
                >
                  <Input 
                    type="email" 
                    size="large" 
                    placeholder="jolaya@example.com" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                  />
                </Form.Item>
              </Col>
              
              <Col span={24} className="d-flex gap-3 align-items-center">
                {/* بٹن پر علیحدہ سے onClick لگانے کی ضرورت نہیں، htmlType="submit" فارم کو ٹرگر کرے گا */}
                <Button block type="primary" size="large" loading={isProcessing} htmlType="submit">
                  Forget
                </Button>
                <ColorPicker value={backgroundColor} onChange={(value, col) => setBackgroundColor(col)} />
              </Col>
            </Row>
          </Form>
        </div>
      </div>
    </main>
  );
}

export default Forget;