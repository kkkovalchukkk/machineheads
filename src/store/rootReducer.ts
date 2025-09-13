import { createRouterReducer } from "@lagunovsky/redux-react-router";
import { createBrowserHistory } from "history";
import { combineReducers } from "redux";

import signInReducer from "../pages/sign-in/redux/reducer";
import postsReducer from "../pages/posts/redux/reducers";
import tagsReducer from "../pages/tags/redux/reducer";
import authorsReducer from "../pages/authors/redux/reducer";
import profileReducer from "./profile/reducer";
import createPostReducer from "../pages/createPost/redux/reducer";

export const history = createBrowserHistory();

export const rootReducer = combineReducers({
  router: createRouterReducer(history),
  signIn: signInReducer,
  posts: postsReducer,
  tags: tagsReducer,
  authors: authorsReducer,
  profile: profileReducer,
  createPost: createPostReducer,
});
