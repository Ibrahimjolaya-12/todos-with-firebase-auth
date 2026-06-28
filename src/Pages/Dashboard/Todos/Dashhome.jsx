import { Button, Space, Typography } from 'antd';
import React from 'react';
// ✅ FIX 1: Galat aur duplicate icons ka import theek kiya
import { EyeOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
// ✅ FIX 2: useAuth hook ko import kiya taake live Firebase user data mile
import { useAuth } from '@/Context/Auth'; 

const { Title } = Typography;

const Dashhome = () => {
  const navigate = useNavigate();
  
  // ✅ FIX 3: LocalStorage ki jagah useAuth() se live user aur loading state nikali
  const { user, isAppLoading } = useAuth(); 

  // Current time ka sirf "Hour" (ghanta) nikaala (0 se 23 tak)
  const hours = new Date().getHours();
  let greet = "";

  // Hours ke mutabiq greeting decide ki
  if (hours < 12) {
    greet = "Good Morning";
  } else if (hours < 17) {
    greet = "Good Afternoon";
  } else {
    greet = "Good Evening";
  }

  // ✅ FIX 4: Jab tak Firebase background mein state check kar raha hai, crash hone se bachao aur loading dikhao
  if (isAppLoading) {
    return <div style={{ padding: "50px", textAlign: "center" }}>Loading your data...</div>;
  }

  return (
    <>
      <main>
        <div className="p-4 cards rounded-4"> 
          {/* ✅ FIX 5: Firebase mein user ka naam 'displayName' hota hai, fullName nahi! Aur safety ke liye ?. lagaya */}
          <Title level={1}>
            {greet}{user?.displayName ? `, ${user.displayName}` : user?.email ? `, ${user.email.split('@')[0]}` : ""}! 🌐
          </Title>
          <Title level={4}>What do you plan to do today?</Title>
        </div>
        
        <div className="p-4 cards rounded-4 mt-3"> 
          <Title level={3}>Today's New Task</Title>
          <Space size={'large'} className='pt-3'>
            <Button type='primary' onClick={() => { navigate("/dashboard/add") }}>
              <PlusCircleOutlined />Create new Todo
            </Button>
            <Button type='primary' style={{ backgroundColor: "#6f9412" }} onClick={() => { navigate("/dashboard/all") }}>
              <EyeOutlined />View All
            </Button>
          </Space>
        </div>
      </main>
    </>
  );
};

export default Dashhome;