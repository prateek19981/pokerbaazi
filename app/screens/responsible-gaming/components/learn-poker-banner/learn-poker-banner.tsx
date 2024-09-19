import { CustomButton, CustomImage, CustomImageBackground, CustomText, CustomView } from '@components'
import React from 'react'
import { styles } from './learn-poker-banner.style'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef } from '@models'

interface ILearnPokerBanner {
  title: string
  subTitle: string
}

export const LearnPokerBanner: React.FC<ILearnPokerBanner> = (props: ILearnPokerBanner) => {
  const { title, subTitle } = props
  const navigation = useNavigation()
  const handlePress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_LEARN_CLICKED, StoreRef.store.AuthStore)
    navigation.navigate('PokerTV', { screen: 'Learn' })
  }
  return (
    <CustomImageBackground source={getImage('learn_bg')} style={styles.MainBanner} imageStyle={styles.BackgroundImage}>
      <CustomImage source={getImage('poker_table')} style={styles.Image} />
      <CustomView style={styles.Textwrapper}>
        <CustomView style={styles.TextContainer}>
          <CustomText style={styles.PrimaryText}>{title}</CustomText>
          <CustomText style={styles.SecondaryText}>{subTitle}</CustomText>
        </CustomView>
        <CustomButton title={'Explore Now'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonTitle} onPress={handlePress} />
      </CustomView>
    </CustomImageBackground>
  )
}
