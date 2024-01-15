import React from 'react'

export interface CustomTabViewProps {
  tabsData: any[]
  renderScreen: (props) => React.ReactElement
  onActiveIndexChange: (index) => void
  isCircular?: boolean
  TabsComponent: React.ReactElement
}
