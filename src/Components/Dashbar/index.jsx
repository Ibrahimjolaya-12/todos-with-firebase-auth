import React, { useState } from 'react';
import {
  HomeOutlined,
  LogoutOutlined,
  PieChartOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {  Layout, Menu, theme,Breadcrumb } from 'antd';
import { useAuth } from '@/Context/Auth';
import { Link } from 'react-router-dom';
import Todos from '@/Pages/Dashboard/Todos';
import dayjs from 'dayjs';

const { Header, Content, Footer, Sider } = Layout;


function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  };
}

const App = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, handleLogout, isAppLoading } = useAuth();
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // 1. یہاں مینو آئٹم سے 'span' اور 'onClick' ہٹا دیا ہے
  const items = [
    getItem(<Link to="/dashboard" className='text-decoration-none'>Dashboard Home</Link>, '1', <HomeOutlined />),
    getItem('User', 'sub1', <UserOutlined />, [
      getItem('User Data', '3', <UserOutlined />),
    ]),
    getItem('Todos', 'sub2', <PieChartOutlined />, [
      getItem(<Link to="/dashboard/all" className='text-decoration-none'>All Todos</Link>, '6', <PieChartOutlined />), 
      getItem(<Link to="/dashboard/add" className='text-decoration-none'>Add Todo</Link>, '8', <PieChartOutlined />)
    ]),
    getItem('Setting', '9', <SettingOutlined />),
    getItem('Logout', '10', <LogoutOutlined />), // اب یہ کلین ہے
  ];

  // 2. مینو کلک کو ہینڈل کرنے کے لیے یہ فنکشن بنایا ہے
  const handleMenuClick = (e) => {
    if (e.key === '10') {
      handleLogout();
    }
  };

  const currentYear = new Date().getFullYear();


  const [timeDate , setTimeDate] = useState("")
  
  setInterval(() => {
  const now = dayjs(new Date() .toLocaleDateString()).format("dddd DD MMMM YYYY")
  const time = new Date() .toLocaleTimeString()
  setTimeDate(`${now} - ${time}`)
}, 1000);

  // if (isAppLoading) {
  //   return <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
  // }

  return (
    <Layout style={{ minHeight: '100vh' , display: 'flex', flexDirection: 'row' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
        <div className="demo-logo-vertical" />
        <div className="py-3">
          <h4 className="ant-typography mb-0 pb-5 text-center text-white">React Todos</h4>
        </div>
        {/* 3. یہاں مینو کے اوپر onClick کا پروپ دیا گیا ہے */}
        <Menu 
          theme="dark" 
          defaultSelectedKeys={['1']} 
          mode="inline" 
          items={items} 
          onClick={handleMenuClick} 
        />
      </Sider>
      
      <Layout style={{ display: 'flex', flexDirection: 'column', width: '100%' ,minHeight: '100vh' }}>
       <h5 style={{ display: "flex", alignItems: "center", justifyContent:"space-between", padding: "10px" }}>
  <span>{timeDate}</span>
  <span>{user?.email || "Guest User"}</span>
</h5>
        <Content style={{ margin: '0 16px', display: 'flex', flexDirection: 'column' }}>
          <Breadcrumb style={{ margin: '16px 0' }} />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Todos/> 
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
            ©{currentYear}. All rights Reserved || Ibrahim JolaYa
        </Footer>
      </Layout>
    </Layout>
  );
};

export default App;