import { Col, Row, Typography, Form, Input, Button, message, ColorPicker } from "antd";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/Context/Auth"; 
import { auth } from "../../../Config/Firebase";
import { signInWithEmailAndPassword } from "firebase/auth"; 
const {Paragraph, Title } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const [backgroundColor, setBackgroundColor] = useState("#1d3557");
  const [isProcessing, setIsProcessing] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email || !password) {
      return message.error("Please fill all fields!");
    }

    setIsProcessing(true);

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        message.success("Welcome! Login successfully");
        
        // ✅ Firebase context khud hi user detect karke login kar dega, tum bas direct navigate karo!
        navigate('/dashboard');
      })
      .catch((error) => {
        console.error('Login Error:', error);
        message.error("Invalid Credentials or User not found!");
      })
      .finally(() => {
        setIsProcessing(false);
      });
  };

  return (
    <main className="auth" style={{ background: backgroundColor, minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <div className="card p-3 rounded-4 mx-auto" style={{ maxWidth: "400px" }}>
          <Title level={1} className="text-center">Login</Title>
          <div className="d-flex gap-2 justify-centent-center flex-column" >
            <div  className="d-flex gap-2 flex-row ">
            <Title  level={5} >Don't have account?</Title>  <Link to='/auth/register' className="text-info text-decoration-none">Create Account</Link>
            </div>
            <div  className="d-flex gap-2 flex-row">
            <Title  level={5} >Forget Password</Title>  <Link to='/auth/forget' className="text-info text-decoration-none  mb-5">Forget password</Link>
            </div>
            
          </div>
          <Form layout="vertical" onFinish={handleSubmit}>
            <Row>
             
              <Col span={24}>
                <Form.Item label="Email :" required>
                  <Input type="email" size="large" placeholder="jolaya@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Password :" required>
                  <Input.Password size="large" placeholder=". . . . . . . ." value={password} onChange={e => setPassword(e.target.value)} />
                </Form.Item>
              </Col>
              
              <Col span={24} className="d-flex gap-3 align-items-center">
                <Button block type="primary" size="large" loading={isProcessing} htmlType="submit">Login</Button>
                <ColorPicker value={backgroundColor} onChange={(value, col) => setBackgroundColor(col)} />
              </Col>
              
            </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Login;