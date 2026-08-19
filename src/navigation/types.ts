import type { NavigatorScreenParams } from '@react-navigation/native';

export type HomeStackParamList = {
  HomeScreen: undefined;
};

export type InboxStackParamList = {
  InboxScreen: undefined;
};

export type ClientsStackParamList = {
  ClientsScreen: undefined;
};

export type CalendarStackParamList = {
  CalendarScreen: undefined;
};

export type MenuStackParamList = {
  MenuScreen: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Inbox: NavigatorScreenParams<InboxStackParamList>;
  Clients: NavigatorScreenParams<ClientsStackParamList>;
  Calendar: NavigatorScreenParams<CalendarStackParamList>;
  Menu: NavigatorScreenParams<MenuStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
