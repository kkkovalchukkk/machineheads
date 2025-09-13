import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  Avatar,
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
  Input,
  Modal,
  Tag,
  Image,
  Badge,
  Descriptions,
} from "antd";
import {
  ReloadOutlined,
  UserOutlined,
  CalendarOutlined,
  EyeOutlined,
} from "@ant-design/icons";

import { selectAuthorsData, selectAuthorsStore } from "./redux/selectors";
import { getAuthors } from "./redux/actions";
import type { Author } from "./redux/types";

const { Title, Text } = Typography;
const {} = Input;

const Authors: React.FC = () => {
  const dispatch = useDispatch();
  const authorsStore = useSelector(selectAuthorsStore);
  const authors: Author[] = useSelector(selectAuthorsData);
  const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { loading, error } = authorsStore;

  useEffect(() => {
    if (authors.length === 0) {
      dispatch(getAuthors());
    }
  }, [dispatch, authors.length]);

  const handleRefresh = () => {
    dispatch(getAuthors());
  };

  const handleViewAuthor = (author: Author) => {
    setSelectedAuthor(author);
    setIsModalVisible(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getFullName = (author: Author) => {
    return `${author.lastName} ${author.name} ${author.secondName}`.trim();
  };

  const getInitials = (author: Author) => {
    return `${author.lastName?.[0] || ""}${
      author.name?.[0] || ""
    }`.toUpperCase();
  };

  if (error) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Ошибка загрузки авторов"
          description="Не удалось загрузить список авторов. Попробуйте обновить страницу."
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

  return (
    <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>
      <Card>
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={12}>
            <Title level={2}>👥 Авторы</Title>
            <Text type="secondary">Управление авторами контента</Text>
          </Col>
          <Col xs={24} md={12}>
            <Row gutter={[16, 16]} justify="end">
              <Col xs={24} sm={12} md={8}>
                <Statistic
                  title="Всего авторов"
                  value={authors.length}
                  valueStyle={{ fontSize: "24px" }}
                />
              </Col>
              <Col xs={24} sm={12} md={16}>
                <Space>
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={handleRefresh}
                    loading={loading}
                  >
                    Обновить
                  </Button>
                </Space>
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      <Divider />

      <Card>
        {loading && authors.length === 0 ? (
          <Row gutter={[16, 16]}>
            {Array.from({ length: 6 }).map((_, index) => (
              <Col xs={24} sm={12} md={8} key={index}>
                <Card size="small">
                  <Skeleton active avatar paragraph={{ rows: 2 }} />
                </Card>
              </Col>
            ))}
          </Row>
        ) : authors.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Авторов пока нет"
          ></Empty>
        ) : (
          <Row gutter={[16, 16]}>
            {authors.map((author) => (
              <Col xs={24} sm={12} md={8} key={author.id}>
                <Card
                  hoverable
                  actions={[
                    <EyeOutlined
                      key="view"
                      onClick={() => handleViewAuthor(author)}
                    />,
                  ]}
                >
                  <Card.Meta
                    avatar={
                      <Badge count={author.id} size="small" offset={[-5, 5]}>
                        {author.avatar ? (
                          <Image
                            width={64}
                            height={64}
                            src={author.avatar.url}
                            alt={author.avatar.name}
                            style={{
                              borderRadius: "50%",
                              objectFit: "cover",
                            }}
                            placeholder={
                              <Avatar size={64} icon={<UserOutlined />} />
                            }
                          />
                        ) : (
                          <Avatar
                            size={64}
                            icon={<UserOutlined />}
                            style={{ backgroundColor: "#1890ff" }}
                          >
                            {getInitials(author)}
                          </Avatar>
                        )}
                      </Badge>
                    }
                    title={
                      <Text strong style={{ fontSize: "16px" }}>
                        {getFullName(author)}
                      </Text>
                    }
                    description={
                      <Space
                        direction="vertical"
                        size="small"
                        style={{ width: "100%" }}
                      >
                        <Tag color="blue" icon={<UserOutlined />}>
                          ID: #{author.id}
                        </Tag>
                        <Space size="small">
                          <CalendarOutlined />
                          <Text type="secondary" style={{ fontSize: "12px" }}>
                            Добавлен: {formatDate(author.createdAt)}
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

      {/* Модальное окно просмотра автора */}
      <Modal
        title="Просмотр автора"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsModalVisible(false)}>
            Закрыть
          </Button>,
        ]}
        width={600}
      >
        {selectedAuthor && (
          <Row gutter={[24, 24]}>
            <Col span={24} style={{ textAlign: "center" }}>
              {selectedAuthor.avatar ? (
                <Image
                  width={120}
                  height={120}
                  src={selectedAuthor.avatar.url}
                  alt={selectedAuthor.avatar.name}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Avatar
                  size={120}
                  icon={<UserOutlined />}
                  style={{
                    backgroundColor: "#1890ff",
                    fontSize: "36px",
                  }}
                >
                  {getInitials(selectedAuthor)}
                </Avatar>
              )}

              <Title level={3} style={{ marginTop: 16 }}>
                {getFullName(selectedAuthor)}
              </Title>
            </Col>

            <Col span={24}>
              <Card size="small">
                <Descriptions column={1} bordered>
                  <Descriptions.Item label="ID">
                    <Tag color="blue">#{selectedAuthor.id}</Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Имя">
                    <Text strong>{selectedAuthor.name}</Text>
                  </Descriptions.Item>
                  <Descriptions.Item label="Фамилия">
                    <Text strong>{selectedAuthor.lastName}</Text>
                  </Descriptions.Item>
                  <Descriptions.Item label="Отчество">
                    <Text strong>{selectedAuthor.secondName || "—"}</Text>
                  </Descriptions.Item>
                  <Descriptions.Item label="Дата создания">
                    {formatDate(selectedAuthor.createdAt)}
                  </Descriptions.Item>
                  <Descriptions.Item label="Последнее обновление">
                    {formatDate(selectedAuthor.updatedAt)}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            </Col>
          </Row>
        )}
      </Modal>

      {/* Статистика внизу */}
      {authors.length > 0 && (
        <Card style={{ marginTop: 24 }}>
          <Row gutter={[24, 24]}>
            <Col xs={12} md={6}>
              <Statistic title="Всего авторов" value={authors.length} />
            </Col>
            <Col xs={12} md={6}>
              <Statistic
                title="Последний автор"
                value={
                  authors.length > 0 ? formatDate(authors[0].createdAt) : "—"
                }
              />
            </Col>
            <Col xs={12} md={6}>
              <Statistic
                title="С аватарами"
                value={authors.filter((a) => a.avatar).length}
                suffix={`/ ${authors.length}`}
              />
            </Col>
          </Row>
        </Card>
      )}
    </div>
  );
};

export default Authors;
