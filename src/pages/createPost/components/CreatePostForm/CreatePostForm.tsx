// components/CreatePostForm.tsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Form,
  Input,
  Button,
  Upload,
  Select,
  message,
  Card,
  Typography,
  Space,
  Alert,
} from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";
import type { RcFile } from "antd/es/upload";
import { createPost } from "../../redux/actions";
import {
  selectCreatePostLoading,
  selectCreatePostError,
} from "../../redux/selectors";
import { selectProfileData } from "../../../../store/profile/selector";
import type { Tag } from "../../../tags/redux/types";

const { Title } = Typography;
const { TextArea } = Input;
const { Option } = Select;

interface CreatePostFormProps {
  tags: Tag[];
  onSuccess?: () => void;
}

const CreatePostForm: React.FC<CreatePostFormProps> = ({ tags }) => {
  const dispatch = useDispatch();
  const creating = useSelector(selectCreatePostLoading);
  const error = useSelector(selectCreatePostError);
  const profile = useSelector(selectProfileData);
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<RcFile[]>([]);

  const onFinish = (values: any) => {
    if (!profile?.id) {
      message.error("Не удалось определить автора");
      return;
    }

    const formData = {
      code: values.code,
      title: values.title,
      authorId: 120,
      //   tagIds: values.tagIds || [],
      text: values.text,
      previewPicture: fileList[0],
    };

    dispatch(createPost(formData));
  };

  const beforeUpload = (file: RcFile) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("Можно загружать только изображения!");
    }

    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error("Изображение должно быть меньше 5MB!");
    }

    if (isImage && isLt5M) {
      setFileList([file]);
    }

    return false;
  };

  const onRemove = () => {
    setFileList([]);
  };

  return (
    <Card>
      <Title level={3}>Создание нового поста</Title>

      {error && (
        <Alert
          message="Ошибка"
          description={error}
          type="error"
          style={{ marginBottom: 16 }}
        />
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        disabled={creating}
      >
        <Form.Item
          name="title"
          label="Заголовок"
          rules={[{ required: true, message: "Введите заголовок" }]}
        >
          <Input placeholder="Введите заголовок поста" />
        </Form.Item>

        <Form.Item
          name="code"
          label="URL-код"
          rules={[{ required: true, message: "Введите URL-код" }]}
        >
          <Input placeholder="например, my-awesome-post" />
        </Form.Item>

        {/* <Form.Item name="tagIds" label="Теги">
          <Select
            mode="multiple"
            placeholder="Выберите теги"
            optionFilterProp="children"
          >
            {tags.map((tag) => (
              <Option key={tag.id} value={tag.id}>
                {tag.name}
              </Option>
            ))}
          </Select>
        </Form.Item> */}

        <Form.Item
          name="text"
          label="Текст поста"
          rules={[{ required: true, message: "Введите текст поста" }]}
        >
          <TextArea rows={6} placeholder="Введите текст поста..." />
        </Form.Item>

        <Form.Item label="Превью-изображение">
          <Upload
            beforeUpload={beforeUpload}
            onRemove={onRemove}
            fileList={fileList}
            maxCount={1}
            accept="image/*"
          >
            <Button icon={<UploadOutlined />}>Выберите изображение</Button>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              loading={creating}
              icon={<PlusOutlined />}
              disabled={!profile?.id} // ← Блокируем если нет профиля
            >
              Создать пост
            </Button>
            <Button onClick={() => form.resetFields()}>Очистить</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default CreatePostForm;
