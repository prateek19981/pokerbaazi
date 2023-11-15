export interface HomeSitAndGoProps {
  navigation: any
  route: {
    params: {
      from?: string
      tab?: string
      onlyCompleted?: boolean
    }
  }
}
