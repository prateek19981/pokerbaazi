import { CustomView, CustomImageBackground, CustomPressable, CustomImage, CustomFastText } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { trackEventCleverTap } from '@utils'
import React from 'react'
import { winnersConfig } from '../../../Config/winners-config'
import { styles } from '../winners-carousel.styles'
import { TRACK_EVENTS } from '../../../Events/events'

export const LastCard = ({
  cardNumber,
  hideButtons
}): React.JSX.Element => {
  const navigation = useNavigation()
  const store = useStores()
  const {
    WinnerScreen: {
      carousel: {
        cardBackgroundImage,
        lastCardAvatarImage,
        lastCardDataImage,
        actionButtons: { secondaryCTA }
      },
      viewAll
    }
  } = winnersConfig

  const onPressViewAllEvent = (): void => {
    trackEventCleverTap(TRACK_EVENTS.WINNER_CARD_CLICKED, store.AuthStore, {
      cardNumber,
      action: 'view_all_events'
    })
    navigation.navigate('WinnersAllEvents')
  }

  return (
    <CustomView style={[styles.CarouselCard, hideButtons && styles.CarouselCardHideButton]}>
      <CustomImageBackground resizeMode="stretch" style={styles.CardBackground} source={{ uri: cardBackgroundImage }}>

        <CustomView style={styles.LastItemAvatar}>
          <CustomImage source={{ uri: lastCardAvatarImage }} style={styles.LastItemAvatarImage} />
        </CustomView>

        <CustomView style={styles.Content}>
          <CustomImage source={{ uri: lastCardDataImage }} style={styles.LastCardDataImage} />

        </CustomView>

        <CustomPressable
          onPress={onPressViewAllEvent}
          style={[styles.ViewAllEventButton, { backgroundColor: secondaryCTA.backgroundColor }]}
        >
          <CustomFastText style={[styles.ViewAllEventButtonText, { color: secondaryCTA.textColor }]}>{viewAll.text}</CustomFastText>
        </CustomPressable>
      </CustomImageBackground>
    </CustomView>
  )
}
