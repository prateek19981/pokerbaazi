import * as React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { LoadProgressProps } from './load-progress.props'
import { makeStyles } from './load-progress.styles'
import { useTheme } from '../../../app/theme'
import { CardView } from '../card-view/card-view'

export const LoadProgress: React.FunctionComponent<LoadProgressProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { visible, absoluteCenter, containerStyle } = props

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
          <Text style={styles.LoadingText}>Loading...</Text>
        </View>
      </CardView>
    </View>
  )
}
