interface Navigation {
  navigate?: (arg) => void;
  emit?: (arg) => any;
}

interface State {
  routes?: Array<any>;
  index?: number;
}

export interface TabsProps {
 state?: any,
    descriptors?: any,
    navigation?: any,
    position?: any,
    tables?: any,
    setTables?: any,
}
