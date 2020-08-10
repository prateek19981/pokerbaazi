import * as React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { LoadProgressProps } from './load-progress.props'
import { styles } from './load-progress.styles'
import { colors } from '../../../app/theme'

export const LoadProgress: React.FunctionComponent<LoadProgressProps> = props => {
  const { visible } = props

  return (
    <View style={styles.ParentView}>
      <View style={styles.AnimatedParentView}>
        <ActivityIndicator
          style={styles.ActivityIndicator}
          hidesWhenStopped={visible}
          color={colors.palette.blue04}
          size="large"
        />
        <View style={styles.LoadingTextContainer}>
          <Text style={styles.LoadingText}>Loading...</Text>
        </View>
      </View>
    </View>
  )
}
