import React from 'react'
import { CardView } from '../card-view'
import { styles } from './double-decker-card.styles'
import { CustomPressable } from '../custom-native-components'
import { ViewStyle } from 'react-native'

interface DoubleDeckerCardProps {
  mainInfoComponent: React.ReactElement
  topContainerComponent?: React.ReactElement
  customStyles?: ViewStyle
  onPress?: () => void
  testId?: string
  mainInfoStyles?: ViewStyle
}

export const DoubleDeckerCard: React.FC<DoubleDeckerCardProps> = ({ mainInfoComponent, topContainerComponent, customStyles, onPress, testId, mainInfoStyles}) => (
  <CustomPressable testID={ testId || undefined } activeOpacity={0.7} style={[styles.CardViewContainer, !!customStyles && customStyles]} disabled={!onPress} onPress={onPress}>
    {!!topContainerComponent && topContainerComponent}
    <CardView style={[styles.MainInfoContainer, mainInfoStyles ? mainInfoStyles : {}]}>{mainInfoComponent}</CardView>
  </CustomPressable>
)
