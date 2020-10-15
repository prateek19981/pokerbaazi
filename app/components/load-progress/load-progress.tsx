import * as React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { LoadProgressProps } from './load-progress.props'
import { styles } from './load-progress.styles'
import { colors } from '../../../app/theme'
import { CardView } from '../../components/card-view/card-view'

export const LoadProgress: React.FunctionComponent<LoadProgressProps> = props => {
  const { visible } = props

  return (
    <View style={styles.Container}>
      <CardView style={styles.AnimatedParentView}>
        <ActivityIndicator
          style={styles.ActivityIndicator}
          hidesWhenStopped={visible}
          color={colors.palette.blue04}
          size="large"
        />
        <View style={styles.LoadingTextContainer}>
          <Text style={styles.LoadingText}>Loading...</Text>
        </View>
      </CardView>
    </View>
  )
}
