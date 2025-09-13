import { Button, Card, Flex, Spin, Statistic } from "antd";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  selectTagsData,
  selectTagsStore,
} from "../../pages/tags/redux/selectors";
import { TagOutlined } from "@ant-design/icons";
import { getTags } from "../../pages/tags/redux/actions";

const TagsWidget = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const tagsStore = useSelector(selectTagsStore);
  const tagsData = useSelector(selectTagsData);

  useEffect(() => {
    dispatch(getTags());
  }, [dispatch]);

  return (
    <Card title={"Теги"} variant="outlined">
      <Flex vertical gap={4} align="center" justify="space-between">
        {<Spin spinning={tagsStore.loading} />}
        <Statistic
          title="Всего тегов"
          value={tagsData.length}
          prefix={<TagOutlined />}
        />
        <Button onClick={() => navigate("/tags")} type="primary">
          К тегам
        </Button>
      </Flex>
    </Card>
  );
};

export default TagsWidget;
