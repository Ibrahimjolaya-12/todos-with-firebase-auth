import { Col, Row, Typography } from 'antd'
import React from 'react'
const{Paragraph}= Typography
const Copyright = () => {

    const year=new Date() .getFullYear();

  return (
    <>
    <div className="container-fluid py-2 bg-primary">
        <Row>
            <Col span={24}>
            <Paragraph className="text-center text-white mb-0">&copy; {year}. All Rights Reserved || Ibrahim JolaYa</Paragraph>
            </Col>
        </Row>
    </div>
    </>
  )
}

export default Copyright