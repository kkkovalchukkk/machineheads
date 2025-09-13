import React from "react";
import { Col, Divider, Row } from "antd";
import PostWidget from "../../widgets/PostWidget";
import TagsWidget from "../../widgets/TagsWidget";
import AuthorsWidget from "../../widgets/AuthorsWidget";

const style: React.CSSProperties = { background: "#0092ff", padding: "8px 0" };

const Dashboard = () => {
  return (
    <div style={{ padding: "64px" }}>
      <Divider orientation="left">Виджеты</Divider>
      <Row gutter={{ xs: 8, sm: 16, md: 24 }}>
        <Col span={8}>
          <PostWidget />
        </Col>
        <Col span={8}>
          <TagsWidget />
        </Col>
        <Col span={8}>
          <AuthorsWidget />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
