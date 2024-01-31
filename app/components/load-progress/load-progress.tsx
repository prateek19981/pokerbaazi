import React from 'react'
import { ActivityIndicator, View } from 'react-native'

import { useTheme } from '../../../app/theme'
import { CardView } from '../card-view/card-view'
import { CustomText } from '../custom-native-components'

import { LoadProgressProps } from './load-progress.props'
import { makeStyles } from './load-progress.styles'

export const LoadProgress: React.FunctionComponent<LoadProgressProps> = (props) => {
  const { colors, isDark: isDarkTheme } = useTheme()
  const { visible, absoluteCenter, containerStyle, message = 'Loading...', disableDark } = props
  const isDark = disableDark ? false : isDarkTheme
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[absoluteCenter ? styles.AbsoluteCenter : styles.Container, containerStyle]}>
      <CardView style={styles.AnimatedParentView}>
        <ActivityIndicator
          style={styles.ActivityIndicator}
          animating={visible}
          hidesWhenStopped={true}
          color={isDark ? colors.palette.white : colors.palette.blue04}
          size="large"
        />
        <View style={styles.LoadingTextContainer}>
          <CustomText style={styles.LoadingText}>{message}</CustomText>
        </View>
      </CardView>
    </View>
  )
}
