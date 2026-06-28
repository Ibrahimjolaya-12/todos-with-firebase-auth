import {
  Col,
  Row,
  Typography,
  Form,
  Input,
  Button,
  message,
  ColorPicker,
} from "antd";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/Config/Firebase";

const { Title } = Typography;

const Register = () => {
  const [backgroundColor, setBackgroundColor] = useState("#1d3557");
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setConformPassword] = useState("");

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    // Validations
    if (!trimmedName || !trimmedEmail || !password || !conformPassword) {
      return message.error("Please fill all fields!");
    }
    if (trimmedName.length < 3) {
      return message.warning("Please Enter your Full name (Min 3 characters)");
    }
    if (!isValidEmail(trimmedEmail)) {
      return message.error("Please enter a valid email");
    }
    if (password !== conformPassword) {
      return message.error("Passwords do not match!");
    }
    if (password.length < 6) {
      return message.warning("Password should be at least 6 characters");
    }

    // Loader Active
    setIsProcessing(true);

    // ========================================== Firebase code ========================================================

    createUserWithEmailAndPassword(auth, trimmedEmail, password)
      //     2. KYUN lagana hai? (The Logic)
      // JavaScript ek Single-Threaded zubaan hai. Iska matlab hai yeh ek waqt mein sirf ek hi line chala sakti hai.

      // Agar tum async/await nahi lagaoge, toh JavaScript server ke response ka intezar nahi karegi, balki bhaag kar agli line chala degi. Natija? Tumhara code crash ho jayega kyunki use woh data mila hi nahi hoga jis par usne kaam karna tha.

      .then(async (userCredential) => {
        const user = userCredential.user;

        // Profile update (Save Name)
        //   user: Yeh pehla argument batata hai ki kis bande ki profile badalni hai. (Yeh wahi user hota hai jo abhi abhi createUserWithEmailAndPassword se register hua hai).

        // { displayName: trimmedName }: Yeh doosra argument ek object hota hai jisme hum batate hain ki kya badalna hai. displayName Firebase ka apna fix lafz (key) hai, jisme hum apna variable trimmedName (jo user ne input kiya tha) pass kar dete hain.
        await updateProfile(user, {
          displayName: trimmedName,
        });

        message.success("Account created successfully!");
        navigate("/auth/login");
      })
      .catch((error) => {
        console.error("Registration Error:", error);
        if (error.code === "auth/email-already-in-use") {
          message.error("User already exists with this email");
        } else {
          message.error(error.message || "Registration failed");
        }
      })
      .finally(() => {
        setIsProcessing(false);
      });
  };

  return (
    <main
      className="auth"
      style={{
        background: backgroundColor,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <div
          className="card p-3 rounded-4 mx-auto"
          style={{ maxWidth: "450px" }}
        >
          <Title level={1} className="text-center mb-5">
            Register
          </Title>

          <Form layout="vertical" onFinish={handleSubmit}>
            <Row>
              <Col span={24}>
                <Form.Item label="Full Name :" required>
                  <Input
                    type="text"
                    size="large"
                    placeholder="Jolaya"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Email :" required>
                  <Input
                    type="email"
                    size="large"
                    placeholder="jolaya@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Password :" required>
                  <Input.Password
                    size="large"
                    placeholder=". . . . . . . ."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Confirm Password :" required>
                  <Input.Password
                    size="large"
                    placeholder=". . . . . . . ."
                    value={conformPassword}
                    onChange={(e) => setConformPassword(e.target.value)}
                  />
                </Form.Item>
              </Col>
             
              <Col span={24} className="d-flex gap-3 align-items-center">
                <Button
                  block
                  type="primary"
                  size="large"
                  loading={isProcessing}
                  htmlType="submit"
                >
                  Create new Account
                </Button>
                <ColorPicker
                  value={backgroundColor}
                  onChange={(value, col) => setBackgroundColor(col)}
                />
              </Col>
              <Col span={24} className="mt-4">
                Already have account?
                <Link
                  to="/auth/login"
                  className="text-info text-decoration-none px-2"
                >
                  Login
                </Link>
              </Col>
            </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Register;
