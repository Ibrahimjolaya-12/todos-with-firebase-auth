import { Space, Table, Flex, Button, Typography, Row, Col } from "antd";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
const { Text, Title } = Typography;
import {
  DeleteOutlined,
  EditOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs, query } from "firebase/firestore";
import { firestore } from "../../../Config/Firebase";

const All = () => {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();


  const getTodos = async () => {
    const q = query(collection(firestore, "todos"));


    const array = [];

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      // doc.data() is never undefined for query doc snapshots
      const todo = doc.data()
      array.push({...todo, key: todo.id})
      console.log(doc.id, " => ", doc.data());
    });
    setTodos(array)
  };


  useEffect(() => {
    getTodos()
    // const todos = JSON.parse(localStorage.getItem("todos"));
    // const users = JSON.parse(localStorage.getItem("users"));
    // if (todos) {
    //   setTodos(todos);
    // }
  }, []);


  
  const handleDelete = async (todo) => {
    try{
    await deleteDoc(doc(firestore, "todos", todo.id));
    const filteredTodos = todos.filter((i) => i.id !== todo.id);
    setTodos(filteredTodos);
    window.tostify("Todo Successfully Deleted", "success");
    }catch(error){
      window.tostify("Something wents wrong try again","warning")
    }
    // localStorage.setItem("todos", JSON.stringify(filteredTodos));
  };

  const columns = [
    { title: "Picture", dataIndex: "title" },
    { title: "title", dataIndex: "title" },
    { title: "description", dataIndex: "description" },
    { title: "dueDate", dataIndex: "dueDate" },
    { title: "location", dataIndex: "location" },
    {
      title: "status",
      dataIndex: "status",
      render: (text) => (
        <span
          style={{
            backgroundColor: text === "complete" ? "#101820ff" : "#f2aa4cff",
            color: text === "complete" ? "#fff" : "#101820ff",
            padding: "6px",
            borderRadius: "8px",
          }}
          className="text-capitalize"
        >
          {text}
        </span>
      ),
    }, //Abhi jo aapne likha hai, wo bilkul simple hai aur bina render ke bhi waisa hi dikhega. Lekin render ka asal faida tab hota hai jab aap status ke mutabiq styling badalna chahte ho (jaise Completed par green color aur Pending par red color).
    {
      title: "visibility",
      dataIndex: "visibility",
      render: (text) => (
        <span
          style={{
            fontWeight: "bold",
            color: text === "Private" ? "red" : "green",
          }}
        >
          {text === "Private" ? text + " 🔒" : text + " 🌐"}
        </span>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      render: (text) => (
        <Text>{dayjs(text).format("ddd DD-MMMM-YY    , hh:mm:ss A")}</Text>
      ),
    },
    // Isko apne columns array mein replace karein:
    {
      title: "Created By",
      dataIndex: "fullName", // Sirf main key ka naam
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button type="primary" danger onClick={() => handleDelete(record)}>
            <DeleteOutlined />
          </Button>
          <Button
            type="primary"
            onClick={() => navigate(`/dashboard/edit/${record.id}`)}
          >
            <EditOutlined />
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div className="container">
        <Row>
          <Col
            span={24}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Title>All Todos</Title>
            <Button type="primary" onClick={() => navigate("/dashboard/add")}>
              <PlusCircleOutlined />
              Add Todos
            </Button>
          </Col>
        </Row>
      </div>
      <Table
        columns={columns}
        dataSource={todos}
        rowKey="id"
        pagination={{
          pageSize: 5, // Ek page par sirf 5 items dikhenge
          placement: ["bottomEnd"], // Pagination controls ko center mein dikhane ke liye (optional)
          itemRender: (current, type, originalElement) => {
            if (type === "prev") {
              return <a>‹ Previous</a>;
            }
            if (type === "next") {
              return <a>Next ›</a>;
            }
            return originalElement;
          },
        }}
      />
    </>
  );
};

export default All;
