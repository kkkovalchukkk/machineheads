import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  List,
  Avatar,
  Tag,
  Typography,
  Space,
  Button,
  Row,
  Col,
  Statistic,
  Divider,
  Image,
  Skeleton,
  Alert,
  Empty,
  Pagination,
  Flex,
} from "antd";
import {
  EyeOutlined,
  UserOutlined,
  CalendarOutlined,
  TagsOutlined,
  ReloadOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { selectPostsStore, selectPostsData } from "./redux/selectors";
import { getPosts } from "./redux/actions";
import type { Post } from "./redux/types";
import { useNavigate } from "react-router-dom";

const { Title, Text, Paragraph } = Typography;

const Posts: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const postsStore = useSelector(selectPostsStore);
  const posts: Post[] = useSelector(selectPostsData);

  const { loading, error, currentPage, totalPages, totalCount } = postsStore;

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(getPosts(1));
    }
  }, [dispatch, posts.length]);

  const handlePageChange = (page: number) => {
    dispatch(getPosts(page));
  };

  const handleRefresh = () => {
    dispatch(getPosts(currentPage));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (error) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Ошибка загрузки постов"
          description="Не удалось загрузить список постов. Попробуйте обновить страницу."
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
            <Title level={2}>📝 Посты</Title>
            <Text type="secondary">Управление контентом вашего сайта</Text>
          </Col>
          <Col xs={24} md={12}>
            <Row gutter={[16, 16]}>
              <Col xs={12} sm={8}>
                <Statistic
                  title="Всего постов"
                  value={totalCount}
                  valueStyle={{ fontSize: "24px" }}
                />
              </Col>
              <Col xs={12} sm={8}>
                <Statistic
                  title="Страница"
                  value={currentPage}
                  suffix={`/ ${totalPages}`}
                  valueStyle={{ fontSize: "24px" }}
                />
              </Col>
              <Col xs={24} sm={8}>
                <Space>
                  <Flex vertical gap={32}>
                    <Button
                      icon={<ReloadOutlined />}
                      onClick={handleRefresh}
                      loading={loading}
                    >
                      Обновить
                    </Button>
                    <Button
                      type="primary"
                      icon={<EditOutlined />}
                      onClick={() => navigate("/posts/add")}
                    >
                      Новый пост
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
        {loading && posts.length === 0 ? (
          <List
            itemLayout="vertical"
            dataSource={Array.from({ length: 6 })}
            renderItem={() => (
              <List.Item>
                <Skeleton active avatar paragraph={{ rows: 3 }} />
              </List.Item>
            )}
          />
        ) : posts.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Постов пока нет"
          >
            <Button type="primary">Создать первый пост</Button>
          </Empty>
        ) : (
          <List
            itemLayout="vertical"
            dataSource={posts}
            loading={loading}
            renderItem={(post: Post) => (
              <List.Item
                key={post.id}
                actions={[
                  <Space key="author">
                    <UserOutlined />
                    <Text>{post.authorName || "Неизвестный автор"}</Text>
                  </Space>,
                  <Space key="date">
                    <CalendarOutlined />
                    <Text>{formatDate(post.createdAt)}</Text>
                  </Space>,
                  <Space key="views">
                    <EyeOutlined />
                    <Text>0 просмотров</Text>
                  </Space>,
                ]}
                extra={
                  post.previewPicture && (
                    <Image
                      width={200}
                      height={120}
                      src={post.previewPicture.url}
                      alt={post.previewPicture.name}
                      style={{ objectFit: "cover", borderRadius: 8 }}
                      placeholder={
                        <Skeleton.Image
                          active
                          style={{ width: 200, height: 120 }}
                        />
                      }
                    />
                  )
                }
              >
                <List.Item.Meta
                  avatar={
                    <Avatar
                      size="large"
                      src={post.previewPicture?.url}
                      icon={<UserOutlined />}
                    />
                  }
                  title={
                    <a href={`/posts/${post.id}`} style={{ fontSize: "18px" }}>
                      {post.title}
                    </a>
                  }
                  description={
                    <Space
                      direction="vertical"
                      size="small"
                      style={{ width: "100%" }}
                    >
                      <Paragraph ellipsis={{ rows: 2 }} type="secondary">
                        {post.code}
                      </Paragraph>
                      {post.tagNames && post.tagNames.length > 0 && (
                        <Space size="small">
                          <TagsOutlined />
                          {post.tagNames.map((tag, index) => (
                            <Tag key={index} color="blue" style={{ margin: 0 }}>
                              {tag}
                            </Tag>
                          ))}
                        </Space>
                      )}
                    </Space>
                  }
                />

                <div style={{ marginTop: 12 }}>
                  <Space>
                    <Text type="secondary" style={{ fontSize: "12px" }}>
                      Обновлено: {formatDate(post.updatedAt)}
                    </Text>
                    <Text type="secondary" style={{ fontSize: "12px" }}>
                      ID: #{post.id}
                    </Text>
                  </Space>
                </div>
              </List.Item>
            )}
          />
        )}

        {totalPages > 1 && (
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Pagination
              current={currentPage}
              total={totalCount}
              pageSize={postsStore.perPage}
              onChange={handlePageChange}
              showSizeChanger={false}
              showQuickJumper
              showTotal={(total, range) =>
                `${range[0]}-${range[1]} из ${total} постов`
              }
              disabled={loading}
            />
          </div>
        )}
      </Card>

      <Card style={{ marginTop: 24 }}>
        <Row gutter={[24, 24]}>
          <Col xs={12} md={6}>
            <Statistic title="Всего постов" value={totalCount} />
          </Col>
          <Col xs={12} md={6}>
            <Statistic title="Страниц" value={totalPages} />
          </Col>
          <Col xs={12} md={6}>
            <Statistic title="На странице" value={postsStore.perPage} />
          </Col>
          <Col xs={12} md={6}>
            <Statistic title="Текущая страница" value={currentPage} />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default Posts;
