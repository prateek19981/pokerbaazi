import React from 'react'

export interface CustomTabViewProps {
  tabsData: any[]
  renderScreen: (props) => React.ReactElement
  renderTabs: (props: any) => React.ReactElement
  onActiveIndexChange: (index) => void
  isCircular?: boolean
}
