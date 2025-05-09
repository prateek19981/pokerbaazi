import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomPressable, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { StoreRef, useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { Text } from 'react-native'
import { MSITE_PAGES } from '../../screens/m-site/m-site-pages'
import { styles } from './trophy-cabinet-cta.styles'

interface TrophyCabinetCTAProps {
  isSelf?: boolean
  userId?: number
  userName?: string
}

export const TrophyCabinetCTA = observer((props: TrophyCabinetCTAProps) => {
  const store = useStores()
  const navigation = useNavigation()
  const { isSelf, userName, userId = store.AuthStore.userId  } = props

  const fetchData = async (): Promise<void> => {
    await store.TrophyCabinetStore.fetchAwardsAvailable(userId)
  }
  useFocusEffect(
    React.useCallback(() => {
      fetchData()
    }, [userId])
  )

  const isTrophyAvailable = store.TrophyCabinetStore.isTrophyAvailable
  const hasArrangedTrophies = store.TrophyCabinetStore.hasArrangedTrophies
  const exploreText = isSelf ? (isTrophyAvailable ? 'Your Collection, Your Glory' : 'Explore Your Cabinet') : `${userName} Cabinet`
  const subText = isSelf
    ? isTrophyAvailable
      ? 'Checkout & Customize Your Cabinet'
      : 'A special place for future achievements'
    : 'Discover their most impressive wins'
  const buttonText = !isSelf || hasArrangedTrophies || !isTrophyAvailable ? 'Go to Cabinet' : 'Setup Now'
  const imageSource =
    !isSelf || (isTrophyAvailable && hasArrangedTrophies)
      ? getImage('mini_cabinet_cta_full')
      : isTrophyAvailable
        ? getImage('mini_cabinet_cta_empty')
        : getImage('trophy_cta')

  const onPressNavigate = (screen: string, userId: number, userName: string) => {
    screen && navigation.navigate(screen, { userId, userName })
  }

  return !isSelf && !isTrophyAvailable
    ? null
    : (
      <CustomView style={styles.Container}>
        <CustomImageBackground
          source={getImage('explore_trophies_bg')}
          style={styles.BackgroundImage}
        >
          <CustomView style={styles.ContainerWrapper}>
            <CustomView style={styles.TitleTextContainer}>
              <Text style={styles.MainTextStyle} numberOfLines={1}>{exploreText}</Text>
              <CustomPressable onPress={() => {
                navigation.navigate('MSite', {
                  mSiteFileName: MSITE_PAGES.TROPHY_CABINET
                })
              }}
              style={styles.IconWrapper}
              >
                <Icon name="tool-tip-ofc" size={16} color={colors.palette.white} />
              </CustomPressable>
            </CustomView>
            <Text style={styles.SubTextStyle}>{subText}</Text>
            <CustomTouchableOpacity
              style={styles.ButtonStyle}
              onPress={() => {
                trackEventCleverTap(TRACK_EVENTS.TROPHIES_GO_TO_CABINET_BANNER_CLICKED, StoreRef.store?.AuthStore, {
                  state: isSelf
                })
                onPressNavigate('TrophyAndCabinet', userId, userName )
              }}
            >
              <Text style={styles.ButtonText}>{buttonText}</Text>
              <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.blue67} />
            </CustomTouchableOpacity>
          </CustomView>
          <CustomView
            testID={`${
              isSelf
                ? isTrophyAvailable && hasArrangedTrophies
                  ? 'my-cabinet-career-1'
                  : isTrophyAvailable
                    ? 'my-cabinet-setup'
                    : 'my-cabinet-career-0'
                : 'opponent-cabinet'
            }`}
            style={styles.TrophyImageContainer}
          >
            <CustomImage resizeMode="cover" source={imageSource} style={styles.CabinetImageStyle} />
          </CustomView>
        </CustomImageBackground>
      </CustomView>
    )
})
