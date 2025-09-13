import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  Descriptions,
  Tag,
  Avatar,
  Row,
  Col,
  Typography,
  Divider,
  Space,
  Button,
  Statistic,
  Spin,
  Alert,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  ClockCircleOutlined,
  EditOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import type { Profile, ProfileState } from "../../store/profile/types";
import {
  selectProfileData,
  selectProfileStore,
} from "../../store/profile/selector";
import { getProfile } from "../../store/profile/actions";

const { Title, Text } = Typography;

const Profile: React.FC = () => {
  const dispatch = useDispatch();
  const profileStore: ProfileState = useSelector(selectProfileStore);
  const profile: Profile | null = useSelector(selectProfileData);

  const { loading, error } = profileStore;

  useEffect(() => {
    if (!profile) {
      dispatch(getProfile());
    }
  }, [dispatch, profile]);

  const handleRefresh = () => {
    dispatch(getProfile());
  };

  if (loading && !profile) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <Spin size="large" tip="Загрузка профиля..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Ошибка загрузки профиля"
          description="Не удалось загрузить данные профиля. Попробуйте обновить страницу."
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

  if (!profile) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Профиль не найден"
          description="Данные профиля недоступны"
          type="warning"
          showIcon
        />
      </div>
    );
  }

  const fullName = `${profile.name}`.trim();

  const getStatusColor = (statusCode: number) => {
    switch (statusCode) {
      case 1:
        return "green";
      case 2:
        return "orange";
      case 3:
        return "red";
      default:
        return "default";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>
      <Card
        loading={loading}
        extra={
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleRefresh}
              disabled={loading}
            >
              Обновить
            </Button>
          </Space>
        }
      >
        <Title level={2} style={{ marginBottom: 24 }}>
          <UserOutlined /> Профиль пользователя
        </Title>

        <Row gutter={[24, 24]}>
          <Col xs={24} md={16}>
            <Card title="Основная информация" style={{ marginBottom: 24 }}>
              <Descriptions column={1} bordered>
                <Descriptions.Item label="ФИО">
                  <Text strong>{fullName}</Text>
                </Descriptions.Item>

                <Descriptions.Item label="Email">
                  <Space>
                    <MailOutlined />
                    <Text>{profile.email}</Text>
                  </Space>
                </Descriptions.Item>

                <Descriptions.Item label="Телефон">
                  <Space>
                    <PhoneOutlined />
                    <Text>{profile.phone}</Text>
                  </Space>
                </Descriptions.Item>

                <Descriptions.Item label="ID пользователя">
                  <Text code>#{profile.id}</Text>
                </Descriptions.Item>
              </Descriptions>
            </Card>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Card title="Роли" size="small">
                  <Space direction="vertical" style={{ width: "100%" }}>
                    {profile.roles.map((role, index) => (
                      <Tag
                        key={index}
                        color="blue"
                        icon={<SafetyCertificateOutlined />}
                        style={{ padding: "8px 12px", margin: 4 }}
                      >
                        {role.name}
                      </Tag>
                    ))}
                  </Space>
                </Card>
              </Col>

              <Col xs={24} sm={12}>
                <Card title="Статус" size="small">
                  <Space direction="vertical" align="center">
                    <Tag
                      color={getStatusColor(profile.status.code)}
                      style={{
                        padding: "12px 16px",
                        fontSize: "14px",
                        borderRadius: 8,
                      }}
                    >
                      {profile.status.name}
                    </Tag>
                    <Tag color={profile.isActive ? "green" : "red"}>
                      {profile.isActive ? "Активен" : "Неактивен"}
                    </Tag>
                  </Space>
                </Card>
              </Col>
            </Row>
          </Col>

          <Col xs={24} md={8}>
            <Card title="Метаданные" style={{ marginBottom: 24 }}>
              <Space direction="vertical" style={{ width: "100%" }}>
                <Statistic
                  title="Дата создания"
                  value={formatDate(profile.createdAt)}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ fontSize: "14px" }}
                />

                <Divider style={{ margin: "12px 0" }} />

                <Statistic
                  title="Последнее обновление"
                  value={formatDate(profile.updatedAt)}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ fontSize: "14px" }}
                />
              </Space>
            </Card>

            <Card title="Статус аккаунта" size="small">
              <div style={{ textAlign: "center" }}>
                <Avatar
                  size={64}
                  icon={<UserOutlined />}
                  style={{
                    backgroundColor: profile.isActive ? "#52c41a" : "#f5222d",
                    marginBottom: 16,
                  }}
                />
                <Text strong style={{ display: "block", marginBottom: 8 }}>
                  {profile.isActive
                    ? "Аккаунт активен"
                    : "Аккаунт заблокирован"}
                </Text>
                <Text type="secondary">
                  {profile.isActive
                    ? "Пользователь имеет доступ к системе"
                    : "Доступ к системе ограничен"}
                </Text>
              </div>
            </Card>
          </Col>
        </Row>

        <Card title="Дополнительная информация" style={{ marginTop: 24 }}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <div style={{ textAlign: "center" }}>
                <Title level={5}>Роли в системе</Title>
                <Text>{profile.roles.length}</Text>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div style={{ textAlign: "center" }}>
                <Title level={5}>Статус</Title>
                <Tag color={getStatusColor(profile.status.code)}>
                  {profile.status.code}
                </Tag>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div style={{ textAlign: "center" }}>
                <Title level={5}>Активность</Title>
                <Tag color={profile.isActive ? "green" : "red"}>
                  {profile.isActive ? "✓" : "✗"}
                </Tag>
              </div>
            </Col>
          </Row>
        </Card>
      </Card>
    </div>
  );
};

export default Profile;
