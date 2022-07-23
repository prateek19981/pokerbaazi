import React, { useRef } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { BonusTimer, CardView, CustomImage } from '@components'

import { images, trackCustomEventFirebase, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { SectionCardProps } from './cashier-other-item.props'
import { makeStyles } from './cashier-other-item.styles'

export const CashierOtherItem: React.FunctionComponent<SectionCardProps> = (props) => {
  const navigation = useNavigation()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { navigateTo, icon, title, description, options, timer } = props

  const onPress = useRef(() => {
    if (options)
      navigation.navigate(navigateTo, JSON.parse(options))
    else {
      trackCustomEventFirebase(TRACK_EVENTS.INVITE_CODE_CLICKED_CASHIER, store.AuthStore)
      trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_CLICKED_CASHIER, store.AuthStore)
      navigation.navigate(navigateTo)
    }
  }
  ).current

  return (
    <CardView isTouchable={true} style={styles.SmallCardView} onPress={navigateTo && onPress}>
      <View style={styles.Row}>
        <View style={styles.CardIconOffsetContainer}>
          <CustomImage source={images[icon]} style={styles.CardIconOffset} />
        </View>
        <View style={styles.ButtonTextContainer}>
          <Text style={styles.OtherGreyStaticText}>{title}</Text>
          <Text style={styles.OtherGreySubText}>{description} <BonusTimer timer={timer} /></Text>
        </View>
      </View>
      <View style={styles.ArrowContainer}>
        <View style={styles.Arrow} />
      </View>
    </CardView>
  )
}
