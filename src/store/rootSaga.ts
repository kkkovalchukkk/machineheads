import { all } from "redux-saga/effects";
import { signInSaga } from "../pages/sign-in/redux/sagas";
import { postsSaga } from "../pages/posts/redux/sagas";
import { tagsSaga } from "../pages/tags/redux/sagas";
import { authorsSaga } from "../pages/authors/redux/sagas";
import { profileSaga } from "./profile/sagas";
import { createPostSaga } from "../pages/createPost/redux/sagas";

export default function* rootSaga() {
  yield all([
    signInSaga(),
    profileSaga(),
    postsSaga(),
    tagsSaga(),
    authorsSaga(),
    createPostSaga(),
  ]);
}
