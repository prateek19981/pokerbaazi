import React, { FunctionComponent, memo } from 'react'

import { HeaderContainerProps } from './header-container.props'
import { CustomImage, CustomText } from '@components'
import { styles } from './header-container.styles'
import { View } from 'react-native'
import { images } from '@utils'

const HeaderContainerComponent: FunctionComponent<HeaderContainerProps> = (props) => {
  const { headerText, isTicket = false, isTourney = false } = props

  return (
    <View style={[styles.HeaderContainer, isTourney && styles.TourneyHeaderContainer, isTicket && styles.TicketHeaderContainer]}>
      <CustomImage style={styles.Supporters} source={images.image_winner_supporter_left} />
      <CustomText style={styles.HeaderText}>{headerText}</CustomText>
      <CustomImage style={styles.Supporters} source={images.image_winner_supporter_right} />
    </View>
  )
}

export const HeaderContainer = memo(HeaderContainerComponent)
