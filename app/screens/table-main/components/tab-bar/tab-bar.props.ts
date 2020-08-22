import Animated from 'react-native-reanimated'

interface Navigation {
  dispatch?: (arg) => void;
  navigate?: (arg) => void;
  emit?: (arg) => any;
}

interface State {
  routes?: Array<any>;
  index?: number;
}

export interface TabBarProps {
  state?: State;
  descriptors?: object;
  navigation?: Navigation;
  position?: Animated.Node<number>;
  tables?: Array<string>;
  onCreateTable?: () => void
}
