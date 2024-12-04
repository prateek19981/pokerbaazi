export interface HomeSitAndGoProps {
  navigation: NavigationType
  route: {
    params: {
      from?: string
      tab?: string
      onlyCompleted?: boolean
    }
  }
}
