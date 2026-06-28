import { Col, Row, Typography } from 'antd'
import React from 'react'
// const {Title}=Typography
import error from "../../../assets/page.jpg"
const PageNot = () => {
  return (
    <>
    <div className="container ">
      <Row>
        <Col span={24}>
        <img src={error} style={{maxHeight:"85.5vh",minWidth:"84vw"}} />
        {/* <Title level={1}>error</Title> */}
        </Col>
      </Row>
    </div>
    </>
  )
}

export default PageNot