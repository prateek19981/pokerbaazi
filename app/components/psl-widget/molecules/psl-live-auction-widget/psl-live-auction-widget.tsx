import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView, PSLQualifierStatusBadge } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { deeplinkNavigate, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { FC } from 'react'
import { StyleSheet } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { PSL_QUALIFIER_STATUS } from '../../helpers'
import { styles } from './psl-live-auction-widget.styles'

export const PSLAuctionLiveWidget: FC = () => {
  const store = useStores()
  const auctionLiveConfig = store.AppStaticConfigStore.pslConfig?.widgets?.auctionLive ?? {}

  const onPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, store.AuthStore, {
      button_name: 'stream_auction'
    })
    if (auctionLiveConfig.auctionLink) {
      deeplinkNavigate({
        redirectionType: REDIRECTION_TYPE.WEBLINK,
        redirectionParams: {
          redirectionUrl: auctionLiveConfig.auctionLink
        }
      })
    }
  }

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomImageBackground source={getImage('psl_widget_bg_image1')} style={styles.BgImageContainer}>
        <LinearGradient colors={[colors.palette.white, colors.palette.white0A]} locations={[0, 0.3]} useAngle angle={10} style={StyleSheet.absoluteFill}/>
      </CustomImageBackground>
      <CustomView style={styles.SpacedCenteredRow}>
        <CustomView style={styles.DateView}>
          <CustomText style={styles.DateText}>{auctionLiveConfig.date}</CustomText>
        </CustomView>
        <PSLQualifierStatusBadge status={PSL_QUALIFIER_STATUS.LIVE} />
      </CustomView>
      <CustomView style={[styles.SpacedCenteredRow, styles.TitleContainer]}>
        <CustomView>
          <CustomText style={styles.Title}>{auctionLiveConfig.title}</CustomText>
          <CustomText style={styles.Description}>{auctionLiveConfig.description}</CustomText>
        </CustomView>
        <CustomImage style={styles.CardImage} source={getImage('psl_auction_stream')} />
      </CustomView>
      <CustomPressable style={styles.ButtonStyle} onPress={onPress}>
        <CustomText style={styles.ButtonText}>{auctionLiveConfig.buttonText}</CustomText>
      </CustomPressable>
    </CustomView>
  )
}
