import React, { useEffect } from "react";
import { Card, Statistic, Button, Flex, Spin } from "antd";
import { RiseOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectPostsData,
  selectPostsStore,
} from "../../pages/posts/redux/selectors";
import { getPosts } from "../../pages/posts/redux/actions";

const PostWidget: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPosts(1));
  }, [dispatch]);

  const postsState = useSelector(selectPostsStore);
  const postData = useSelector(selectPostsData);

  return (
    <Card title={"Посты"} variant="outlined">
      <Flex vertical gap={4} align="center" justify="space-between">
        {<Spin spinning={postsState.loading} />}
        <Statistic
          title="Всего постов"
          value={postData.length}
          prefix={<RiseOutlined />}
        />
        <Button onClick={() => navigate("/posts")} type="primary">
          К постам
        </Button>
      </Flex>
    </Card>
  );
};

export default PostWidget;
