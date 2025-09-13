import { UserOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Spin, Statistic } from "antd";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  selectAuthorsData,
  selectAuthorsStore,
} from "../../pages/authors/redux/selectors";
import { getAuthors } from "../../pages/authors/redux/actions";

const AuthorsWidget = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAuthors());
  }, [dispatch]);

  const authorsState = useSelector(selectAuthorsStore);
  const authors = useSelector(selectAuthorsData);

  return (
    <Card title={"Авторы"} variant="outlined">
      <Flex vertical gap={4} align="center" justify="space-between">
        {<Spin spinning={authorsState.loading} />}
        <Statistic
          title="Всего авторов"
          value={authors.length}
          prefix={<UserOutlined />}
        />
        <Button onClick={() => navigate("/authors")} type="primary">
          К авторам
        </Button>
      </Flex>
    </Card>
  );
};

export default AuthorsWidget;
