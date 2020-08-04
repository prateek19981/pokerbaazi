import * as React from 'react'
import { Animated, View, ViewStyle } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import { lobbyTournamentBannerStyles as styles } from './lobby-tournament-banner.styles'

export interface LobbyTournamentBannerProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
}

const MIN_OPACITY = 0.35
const MAX_OPACITY = 1.0
const ENTRIES = ['banner-1', 'banner-2', 'banner-3']

export const LobbyTournamentBanner: React.FunctionComponent<LobbyTournamentBannerProps> = (
  props,
) => {
  const dotOpacity = ENTRIES.map(() => new Animated.Value(MIN_OPACITY))
  dotOpacity[0].setValue(MAX_OPACITY)

  return useObserver(() => (
    <View style={[styles.Wrapper, props.style]}>
      <View style={styles.PaginationContainer} pointerEvents={'none'}>
        {ENTRIES.map((item, index) => {
          return (
            <Animated.View
              key={index}
              style={[
                styles.PaginationDot,
                {
                  opacity: dotOpacity[index].interpolate({
                    inputRange: [-1, 0, 1],
                    outputRange: [MIN_OPACITY, MAX_OPACITY, MIN_OPACITY],
                  }),
                },
              ]}
            />
          )
        })}
      </View>
    </View>
  ))
}
