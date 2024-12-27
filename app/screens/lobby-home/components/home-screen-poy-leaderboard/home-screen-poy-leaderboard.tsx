import React, { ReactElement } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PoyLeaderboardHomeTile } from '@components'
import { trackEventCleverTap, TRACK_EVENTS } from '@utils'

interface HomeScreenPoyLeaderboardProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement
  PlotlineWidgetBottom: ReactElement
}

export const HomeScreenPoyLeaderboard = observer((props: HomeScreenPoyLeaderboardProps) => {
  const { HeaderComponent, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props
  const store = useStores()
  const { currentUser } = store.PoyLeaderboardStore
  if (!currentUser?.rank) {
    return null
  }

  const eventFunction = (): void => {
    const isInItm = currentUser?.prize != '' && currentUser?.prize != '0'
    let state = 'constant_rank'
    if (isInItm) state = 'in_the_money'
    else if (currentUser?.rankJump > 0) state = 'up_rank'
    else if (currentUser?.rankJump < 0) state = 'down_rank'
    trackEventCleverTap(TRACK_EVENTS.POY_HOMEPAGE_BANNER_CLICKED, store?.AuthStore, { state: state })
  }
  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        {HeaderComponent}

        <PoyLeaderboardHomeTile
          isCalledFromHome
          userName={currentUser?.username}
          state={currentUser?.location}
          points={currentUser?.points}
          rank={currentUser?.rank}
          scoreJump={currentUser?.scoreJump}
          rankJump={currentUser?.rankJump}
          avatarImage={currentUser?.img}
          winning={currentUser?.prize}
          eventFunction={eventFunction}
        />
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
