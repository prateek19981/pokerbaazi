interface Navigation {
  navigate?: (arg) => void;
  emit?: (arg) => any;
}

interface State {
  routes?: Array<any>;
  index?: number;
}

export interface TouranmentTabBarProps {
  // state?: State;
  // descriptors?: object;
  // navigation?: Navigation;
  // position?: number;
  // tables?: Array<string>;
  // setTables?: (arg) => void
  state?: any,
  descriptors?: any,
  navigation?: any,
  position?: any,
  tables?: any,
  setTables?: any,
}
