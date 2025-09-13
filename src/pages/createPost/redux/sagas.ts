// store/posts/sagas.ts
import { call, put, takeEvery } from "redux-saga/effects";
import { setCreatePostError, setCreatePostLoading } from "./actions";

import postsApi from "../../../api/postsApi";
import { CREATE_POST } from "./constants";
import { push } from "@lagunovsky/redux-react-router";

function* createPostHandler(action: { type: string; payload: any }): Generator {
  yield put(setCreatePostLoading(true));

  try {
    const { code, title, authorId, tagIds, text, previewPicture } =
      action.payload;

    const formData = new FormData();
    formData.append("code", code);
    formData.append("title", title);
    formData.append("authorId", authorId.toString());
    formData.append("text", text);

    // if (tagIds && tagIds.length > 0) {
    //   formData.append("tagIds", tagIds.join(","));
    // } else {
    //   formData.append("tagIds", "");
    // }

    if (previewPicture) {
      formData.append("previewPicture", previewPicture);
    }

    console.log("FormData contents:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    const response: any = yield call(postsApi.createPost, formData);
    yield put(push("/posts"));
  } catch (error: any) {
    yield put(setCreatePostError(true));
  } finally {
    yield put(setCreatePostLoading(false));
  }
}

export function* createPostSaga() {
  yield takeEvery(CREATE_POST, createPostHandler);
}
