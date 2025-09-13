import { Menu, Dropdown, Avatar, Button, Space, Typography, Flex } from "antd";

import {
  UserOutlined,
  LogoutOutlined,
  DashboardOutlined,
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectSignInAuthenticated } from "../../pages/sign-in/redux/selectors";
import { selectProfileData } from "../../store/profile/selector";
import { logout } from "../../pages/sign-in/redux/actions";

const { Text } = Typography;

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector(selectSignInAuthenticated);

  const user = useSelector(selectProfileData);

  const handleLogout = () => {
    dispatch(logout());
  };

  const profileMenuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Профиль",
      onClick: () => navigate("/profile"),
    },
    {
      type: "divider" as const,
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Выйти",
      onClick: handleLogout,
    },
  ];

  const mainMenuItems = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Дашборд",
      onClick: () => navigate("/dashboard"),
    },
    {
      key: "posts",
      label: "Посты",
      onClick: () => navigate("/posts"),
    },
    {
      key: "tags",
      label: "Теги",
      onClick: () => navigate("/tags"),
    },
    {
      key: "authors",
      label: "Авторы",
      onClick: () => navigate("/authors"),
    },
  ];

  return (
    <header
      style={{
        width: "100%",
        padding: "16px",
        textAlign: "center",
        boxShadow: "0px 1px 10px rgba(0,0,0,0.3)",
      }}
    >
      <Flex>
        <div style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
          <Text strong style={{ fontSize: "18px" }}>
            Панель администратора
          </Text>
        </div>

        {isAuthenticated && (
          <>
            <Menu
              mode="horizontal"
              items={mainMenuItems}
              style={{
                border: "none",
                flex: 1,
                justifyContent: "center",
              }}
            />

            <Space>
              <Dropdown
                menu={{ items: profileMenuItems }}
                trigger={["click"]}
                placement="bottomRight"
              >
                <Button
                  type="text"
                  style={{ display: "flex", alignItems: "center" }}
                >
                  <Avatar
                    size="small"
                    icon={<UserOutlined />}
                    style={{ marginRight: 8 }}
                  />
                  <Text>{user && user.name}</Text>
                </Button>
              </Dropdown>
            </Space>
          </>
        )}
      </Flex>
    </header>
  );
};

export default Header;
