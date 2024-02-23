enum StoresType {
  VersionStore = 'VersionStore',
  PokerTables = 'PokerTables',
  AuthStore = 'AuthStore',
  AppBannersStore = 'AppBannersStore',
  AppConfigStore = 'AppConfigStore',
  HomeTourneysListStore = 'HomeTourneysListStore',
  HomeCashGamesGroupsStore = 'HomeCashGamesGroupsStore',
  HomeOFCGroupsStore = 'HomeOFCGroupsStore',
  HomeSitAndGoListStore = 'HomeSitAndGoListStore',
  CashierStore = 'CashierStore',
  ReferralStore = 'ReferralStore',
  AppStaticConfigStore = 'AppStaticConfigStore',
  AppAssetsConfigStore = 'AppAssetsConfigStore',
  AudioPlayerStore = 'AudioPlayerStore',
  UserStore = 'UserStore',
  BiometricsStore = 'BiometricsStore',
  AppStateStore = 'AppStateStore',
}

type MigrationDataType = {
  [key in StoresType]?: ObjectType
}
type MigrationFunctionType = (data: MigrationDataType) => MigrationData

type MigrationResultType = {
  data: MigrationDataType
  fromVersion?: number
  toVersion?: number
  storesMigrated?: StoresType[]
}
type MigrationStoreFunctionType = (data: MigrationDataType) => MigrationResultType

type MigrationsType = {
  [key: `v${number}_v${number}`]: MigrationFunctionType
}
