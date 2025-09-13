// pages/CreatePostPage.tsx
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button, Space, Spin } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import CreatePostForm from "./components/CreatePostForm";
import { selectTagsData } from "../tags/redux/selectors";
import { selectProfileData } from "../../store/profile/selector";

const CreatePostPage: React.FC = () => {
  const navigate = useNavigate();
  const tags = useSelector(selectTagsData);
  const profile = useSelector(selectProfileData);

  const handleSuccess = () => {
    navigate("/posts");
  };

  if (!profile) {
    return (
      <div style={{ padding: "24px", textAlign: "center" }}>
        <Spin size="large" tip="Загрузка данных профиля..." />
      </div>
    );
  }

  return (
    <div style={{ padding: "24px", maxWidth: 800, margin: "0 auto" }}>
      <Space direction="vertical" style={{ width: "100%" }} size="large">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/posts")}
          type="text"
        >
          Назад к постам
        </Button>

        <CreatePostForm tags={tags} onSuccess={handleSuccess} />
      </Space>
    </div>
  );
};

export default CreatePostPage;
