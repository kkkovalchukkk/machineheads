import { createStore, applyMiddleware, compose } from "redux";
import createSagaMiddleware from "redux-saga";
import { createRouterMiddleware } from "@lagunovsky/redux-react-router";
import { rootReducer } from "./rootReducer";
import { history } from "./rootReducer";
import rootSaga from "./rootSaga";

const sagaMiddleWare = createSagaMiddleware();
const routerMiddleware = createRouterMiddleware(history);

const composeEnhancer =
  (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export type RootState = ReturnType<typeof rootReducer>;

export const store = createStore(
  rootReducer,
  composeEnhancer(applyMiddleware(sagaMiddleWare, routerMiddleware))
);

sagaMiddleWare.run(rootSaga);
