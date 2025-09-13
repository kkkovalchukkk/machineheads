import React, { useEffect } from "react";
import { Form, Input, Button, Typography, Alert } from "antd";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectSignInAuthenticated,
  selectSignInError,
  selectSignInLoading,
} from "./redux/selectors";
import type { UserCredentials } from "./redux/types";
import { signInRequest } from "./redux/actions";

const { Title } = Typography;

const SignIn: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isSignInLoading = useSelector(selectSignInLoading);
  const isSignInError = useSelector(selectSignInError);
  const isAuthenticated = useSelector(selectSignInAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onFinish = (userData: UserCredentials) =>
    dispatch(signInRequest(userData));

  return (
    <div style={{ textAlign: "center", width: "50vw", margin: "64px auto" }}>
      <Title level={1}>Вход</Title>
      {isSignInError && (
        <Alert
          message="Ошибка логина"
          type="error"
          showIcon
          style={{ marginBottom: 20 }}
        />
      )}
      <Form
        name="signIn"
        initialValues={{ remember: true }}
        layout="vertical"
        onFinish={onFinish}
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Пожалуйста, введите email" },
            { type: "email", message: "Некорректный email" },
          ]}
        >
          <Input placeholder="example@gmail.com" />
        </Form.Item>
        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: "Пожалуйста, введите пароль" }]}
        >
          <Input placeholder="password" />
        </Form.Item>
        <Form.Item>
          <Button
            loading={isSignInLoading}
            type="primary"
            htmlType="submit"
            block
          >
            Войти
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default SignIn;
