import React, { Fragment, useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './stage-indicators.styles'

export interface FriendsInvitedProps {
  data: any
}

enum PAN_STATUS {
  'pending' = 'PendingStageIndicator',
  'missed' = 'MissedStageIndicator',
  'completed' = 'StageReachedIndicator',
}

const StageIndicators: React.FunctionComponent<FriendsInvitedProps> = observer(props => {
  const activeScaleValue = useRef(new Animated.Value(1)).current
  const { data } = props

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(activeScaleValue, {
          duration: 650,
          toValue: 2,
          useNativeDriver: true,
        }),
        Animated.timing(activeScaleValue, {
          duration: 650,
          toValue: 1,
          useNativeDriver: true,
        }),
      ]),
    ).start()
  }, [])

  const renderPANStatusIndicator = (i, index) => {
    return (
      <Fragment key={i.title + index}>
        {i.status === 'active' ? (
          <View style={styles.AlignItemCenter}>
            <View style={styles.AnimatedActiveIndicatorView}>
              <View style={[styles.Indicator, styles.ActiveIndicator]} />
              <Animated.View
                style={[
                  styles.Indicator,
                  styles.ActiveIndicator,
                  styles.AnimatedActiveIndicator,
                  { transform: [{ scale: activeScaleValue }] },
                ]}
              />
            </View>
            <View style={[styles.InactiveLineIndicator, styles.CurrentLineIndicator]} />
          </View>
        ) : (
          <View style={styles.AlignItemCenter}>
            <View style={[styles.Indicator, styles[PAN_STATUS[i.status]]]} />
            <View style={[styles.LineIndicator, styles[PAN_STATUS[i.status]]]} />
          </View>
        )}
      </Fragment>
    )
  }

  const renderStageIndicator = (i, index) => {
    switch (i.status) {
      case 'completed':
        return (
          <View key={i.title + index} style={styles.AlignItemCenter}>
            <View style={[styles.Indicator, styles.StageReachedIndicator]} />
            <View style={styles.LineIndicator} />
          </View>
        )
      case 'active':
        return (
          <View key={i.title + index} style={styles.AlignItemCenter}>
            <View style={styles.AnimatedActiveIndicatorView}>
              <View style={[styles.Indicator, styles.ActiveIndicator]} />
              <Animated.View
                style={[
                  styles.Indicator,
                  styles.ActiveIndicator,
                  styles.AnimatedActiveIndicator,
                  { transform: [{ scale: activeScaleValue }] },
                ]}
              />
            </View>
            <View style={[styles.InactiveLineIndicator, styles.CurrentLineIndicator]} />
          </View>
        )
      default:
        return (
          <View key={i.title + index} style={styles.AlignItemCenter}>
            <View style={[styles.Indicator, styles.InactiveIndicator]} />
            {index !== data.length - 1 && <View style={styles.InactiveLineIndicator} />}
          </View>
        )
    }
  }

  return data.map((i, index) => {
    if (i.key === 'registration') {
      return renderPANStatusIndicator(i, index)
    } else {
      return renderStageIndicator(i, index)
    }
  })
})

export default StageIndicators
