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
type MigrationFunctionType = (data: MigrationDataType) => MigrationDataType

type MigrationResultType = {
  data: MigrationDataType
  dataMigrated: boolean
  storesMigrated: StoresType[]
  fromVersion?: number
  toVersion?: number
  dataMigrated?: boolean
  storesMigrated?: StoresType[]
}
type MigrationStoreFunctionType = (data: MigrationDataType) => MigrationResultType

type MigrationsType = {
  [key: `v${number}_v${number}`]: MigrationFunctionType
}
