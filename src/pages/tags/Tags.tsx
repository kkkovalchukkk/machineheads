import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  Tag as AntTag,
  Typography,
  Space,
  Button,
  Row,
  Col,
  Statistic,
  Divider,
  Skeleton,
  Alert,
  Empty,
  Badge,
  Popover,
  Flex,
} from "antd";
import {
  ReloadOutlined,
  PlusOutlined,
  CalendarOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { selectTagsStore, selectTagsData } from "./redux/selectors";
import { getTags } from "./redux/actions";
import type { Tag } from "./redux/types";

const { Title, Text } = Typography;

const Tags: React.FC = () => {
  const dispatch = useDispatch();
  const tagsStore = useSelector(selectTagsStore);
  const tags: Tag[] = useSelector(selectTagsData);

  const { loading, error } = tagsStore;

  useEffect(() => {
    if (tags.length === 0) {
      dispatch(getTags());
    }
  }, [dispatch, tags.length]);

  const handleRefresh = () => {
    dispatch(getTags());
  };

  const handleCreateTag = () => {
    console.log("Create new tag");
  };

  const handleEditTag = (tag: Tag) => {
    console.log("Edit tag:", tag);
  };

  const handleDeleteTag = (tag: Tag) => {
    console.log("Delete tag:", tag);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTagColor = (code: string) => {
    let hash = 0;
    for (let i = 0; i < code.length; i++) {
      hash = code.charCodeAt(i) + ((hash << 5) - hash);
    }
    const colors = [
      "magenta",
      "red",
      "volcano",
      "orange",
      "gold",
      "lime",
      "green",
      "cyan",
      "blue",
      "geekblue",
      "purple",
    ];
    return colors[Math.abs(hash) % colors.length];
  };

  if (error) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Ошибка загрузки тегов"
          description="Не удалось загрузить список тегов. Попробуйте обновить страницу."
          type="error"
          showIcon
          action={
            <Button size="small" type="primary" onClick={handleRefresh}>
              Повторить
            </Button>
          }
        />
      </div>
    );
  }

  const sortedTags = [...tags].sort((a, b) => a.sort - b.sort);

  return (
    <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>
      <Card>
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={12}>
            <Title level={2}>🏷️ Теги</Title>
            <Text type="secondary">
              Управление тегами для категоризации контента
            </Text>
          </Col>
          <Col xs={24} md={12}>
            <Row gutter={[16, 16]} justify="end">
              <Col xs={24} sm={12} md={8}>
                <Statistic
                  title="Всего тегов"
                  value={tags.length}
                  valueStyle={{ fontSize: "24px" }}
                />
              </Col>
              <Col xs={24} sm={12} md={16}>
                <Space>
                  <Flex vertical gap={24}>
                    <Button
                      icon={<ReloadOutlined />}
                      onClick={handleRefresh}
                      loading={loading}
                    >
                      Обновить
                    </Button>
                  </Flex>
                </Space>
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      <Divider />

      <Card>
        {loading && tags.length === 0 ? (
          <Row gutter={[16, 16]}>
            {Array.from({ length: 8 }).map((_, index) => (
              <Col xs={24} sm={12} md={8} lg={6} key={index}>
                <Card size="small">
                  <Skeleton active paragraph={{ rows: 2 }} />
                </Card>
              </Col>
            ))}
          </Row>
        ) : tags.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Тегов пока нет"
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateTag}
            >
              Создать первый тег
            </Button>
          </Empty>
        ) : (
          <Row gutter={[16, 16]}>
            {sortedTags.map((tag) => (
              <Col xs={24} sm={12} md={8} lg={6} key={tag.id}>
                <Card size="small" hoverable>
                  <Card.Meta
                    avatar={
                      <Badge count={tag.sort} size="small" offset={[-5, 5]}>
                        <AntTag
                          color={getTagColor(tag.code)}
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: 0,
                          }}
                        ></AntTag>
                      </Badge>
                    }
                    title={
                      <Popover content={`Код: ${tag.code}`} trigger="hover">
                        <Text strong style={{ cursor: "pointer" }}>
                          {tag.name}
                        </Text>
                      </Popover>
                    }
                    description={
                      <Space
                        direction="vertical"
                        size="small"
                        style={{ width: "100%" }}
                      >
                        <Text type="secondary" code>
                          {tag.code}
                        </Text>
                        <Space size="small">
                          <CalendarOutlined />
                          <Text type="secondary" style={{ fontSize: "12px" }}>
                            {formatDate(tag.createdAt)}
                          </Text>
                        </Space>
                      </Space>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Card>

      {tags.length > 0 && (
        <Card style={{ marginTop: 24 }}>
          <Row gutter={[24, 24]}>
            <Col xs={12} md={6}>
              <Statistic title="Всего тегов" value={tags.length} />
            </Col>
            <Col xs={12} md={6}>
              <Statistic
                title="Последний тег"
                value={tags.length > 0 ? formatDate(tags[0].createdAt) : "—"}
              />
            </Col>
          </Row>
        </Card>
      )}
    </div>
  );
};

export default Tags;
