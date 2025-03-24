import React, { ReactElement } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { MissionsDailyTaskCard } from '../missions-daily-task-card'

interface MissionsHomeProgressCardProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement
  PlotlineWidgetBottom: ReactElement
}

export const MissionsHomeProgressCard = observer((props: MissionsHomeProgressCardProps) => {
  const {
    HeaderComponent,
    containerStyle,
    PlotlineWidgetTop,
    PlotlineWidgetBottom
  } = props
  const store = useStores()
  const { activeMissions, isMissionEnabledForUser } = store.MissionsStore
  const missions = activeMissions?.missions || []

  if (!isMissionEnabledForUser || !missions.length) {
    return null
  }
  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        {HeaderComponent}
        <MissionsDailyTaskCard mission={missions[0]} showTimer={false} isBirthdayMission={false} homeCard={true}/>
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
