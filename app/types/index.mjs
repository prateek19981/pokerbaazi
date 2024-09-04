const CustomTypes = {
  /* cash-games types */
  COIN_TYPE: 'readonly',
  CashGameGroupType: 'readonly',
  CashGameTableType: 'readonly',
  OFPGameTableType: 'readonly',

  /* common types */
  ObjectType: 'readonly',
  ObjectTypeNumber: 'readonly',
  FunctionType: 'readonly',
  FunctionTypeNumber: 'readonly',
  FunctionTypeString: 'readonly',
  FunctionTypeObject: 'readonly',
  ObjectTypeWithFunction: 'readonly',
  CustomImageSourceType: 'readonly',
  CommonDeviceParamsInterface: 'readonly',

  /* leaderboard types */
  LeaderboardDataType: 'readonly',
  LeaderboardUserType: 'readonly',
  LeaderboardEventDataType: 'readonly',

  /* navigation types */
  TabItemType: 'readonly',
  ExtraParamsType: 'readonly',
  RedirectionParamsType: 'readonly',
  DeeplinkNavigationDataType: 'readonly',
  NavigationType: 'readonly',
  TextStyleType: 'readonly',
  ViewStyleType: 'readonly',
  SectionRedirectionType: 'readonly',
  HomeSectionType: 'readonly',

  /* ofc types */
  OpenFaceItemType: 'readonly',
  OFCGameGroupType: 'readonly',

  /* personalised-targets types */
  PRIZE_TYPES: 'readonly',
  MilestonePrizesType: 'readonly',
  MilestoneType: 'readonly',
  ActiveTargetDataType: 'readonly',
  HomeScreenTileDataType: 'readonly',

  /* pub-sub types */
  PubSubEventCallbackType: 'readonly',

  /* toaster types */
  SnackbarOptions: 'readonly',

  /* node types */
  BufferEncoding: 'readonly'

}

const GlobalTypes = {
  requestAnimationFrame: 'readonly'
}

export const Types = {
  ...GlobalTypes,
  ...CustomTypes
}
