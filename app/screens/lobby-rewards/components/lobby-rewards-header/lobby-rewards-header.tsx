import React, { useCallback } from 'react'
import { Share, Text, TouchableOpacity, View } from 'react-native'

import { CardView, Carousel, CustomGradient, CustomImage, Pagination } from '@components'
import { colors, Icon } from '@theme'
import { CustomSvg, Device, generateBranchObjectLink, images } from '@utils'

import { CommonStyles, styles } from './lobby-rewards-header.styles'
import ShareIcon from '../../assets/share.svg'

import { useStores } from '@models'
import { translate } from '@translate'
import { Sentry } from '@services'
import { useNavigation } from '@react-navigation/core'
import { URL } from '../../../static-screen-urls'
import { useIsFocused } from '@react-navigation/native'

export interface LobbyRewardsHeaderProps {
  balance?: any
  route?: {
    params: {
      tab?: string
    }
  }
}

export const LobbyRewardsHeader: React.FunctionComponent<LobbyRewardsHeaderProps> = (props) => {

  const { balance } = props
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()

  const authDetails = store.AuthDetails

  const { fetchReferralCode, referralCode } = store.ReferralStore

  const width = Device.screenWidth

  const navigatingScreens = {
    browser: 'BrowserView',
    store: 'Store'
  }

  const tinyCarouselData = [
    {
      id: 1,
      icon: 'image_bonus_reward_image',
      iconName: 'Monthly Bonus',
    },
    {
      id: 2,
      icon: 'image_cashback_reward_image',
      iconName: 'Monthly Cashbacks',
    },
    {
      id: 3,
      icon: 'image_diamond_reward_icon',
      iconName: 'Monthly Stars',
    },
  ]

  const renderTinyItem = ({ item }) => {
    return <CardView style={styles.CardContainer} isTouchable={true} onPress={() => {}}>
      <View style={styles.IconContainer}>
        <CustomImage source={images[item.icon]} style={item.icon === 'image_diamond_reward_icon' ? styles.CarouselImage1 : styles.CarouselImage2} />
      </View>
      <Text style={styles.CarouselLabel}>{item.iconName}</Text>
    </CardView>
  }

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => { return (<Pagination animatedIndex={animatedIndex} total={data.length} />) }, [])

  const referShareTitle = translate(`accountApi.referShareTitle`)
  const referShareMessage = translate(`accountApi.referShareMessage`).replace('__REFERRALCODE__', referralCode.referalCode)
  const referLinkTitle = translate(`accountApi.referLinkTitle`)
  const referLinkDescription = translate(`accountApi.referLinkDescription`).replace('__REFERRALCODE__', referralCode.referalCode)
  const referShareCustomMetadata = {
    'redirection_type': 'SCREEN',
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referalCode,
  }

  const onShare = async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDeskptopUrl`))
      const result = await Share.share({
        message: referShareMessage.replace('__LINK__', branchObjectLink.url),
        title: referShareTitle,
      })
    } catch (error) {
      Sentry.log(`Share my app using refer and earn button: ${error}`)
    }
  }

  return <View style={styles.HeaderContainer}>
    <View style={styles.Ellipse}>
      <CustomGradient start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[colors.palette.blue40, colors.palette.blue04, colors.palette.blue40]}
        style={styles.EllipseGradient}
      />
      <View style={styles.ShareIcon}><TouchableOpacity activeOpacity={0.6} onPress={onShare}><ShareIcon /></TouchableOpacity></View>
      <View style={CommonStyles.Center}>
        <View style={CommonStyles.RowCenter}>
          <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
          <Text style={styles.DiamondValue}>{`${balance ? (balance / 1000).toFixed(0) : 0}k`}</Text>
        </View>
        <TouchableOpacity activeOpacity={0.6}
          style={CommonStyles.RowCenter}
          onPress={() => navigation.navigate('Store')}
          // onPress={() => navigation.navigate(navigatingScreens.store)}
        >
          <Text style={styles.TotalDiamondsText}>Total Diamonds</Text>
          <Icon name={'lobby-drawer-arrow'} size={14} color={colors.palette.white} />
        </TouchableOpacity>
      </View>
      <CustomImage source={images['image_ellipse_reward_icon']}
        style={styles.EllipseBGImage}
        resizeMode='contain' />
    </View>
    <View style={styles.ExclusiveBenefitsContainer}>
      <View style={styles.OverViewExclusiveTextContainer}>
        <Text style={styles.OverViewText}>OVERVIEW OF</Text>
        <View style={styles.ExclusiveBenefitsTextContainer}>
          <CustomSvg.Svg height='27' width='170' style={styles.ExclusiveBenefitsGradient}>
            <CustomSvg.Defs>
              <CustomSvg.RadialGradient
                id='grad'
                cx='50%'
                cy='50%'
                rx='150%'
                ry='150%'
                fx='50%'
                fy='50%'
                gradientUnits='userSpaceOnUse'
              >
                <CustomSvg.Stop offset='0%' stopColor='#DB1FA9' stopOpacity='1' />
                <CustomSvg.Stop offset='100%' stopColor='#061F70' stopOpacity='1' />
              </CustomSvg.RadialGradient>
            </CustomSvg.Defs>
            <CustomSvg.Rect
              x='0'
              y='0'
              width='170'
              height='27'
              fill='url(#grad)'
            />
          </CustomSvg.Svg>
          <Text style={styles.ExclusiveBenefitsText}>EXCLUSIVE BENEFITS</Text>
        </View>
      </View>
      <TouchableOpacity activeOpacity={0.6} onPress={() => {
        navigation.navigate(navigatingScreens.browser, {
          uri: URL.NEED_HELP,
          title: 'View All',
        })
      }}>
        <Text style={styles.ViewAllText}>View All</Text>
      </TouchableOpacity>
    </View>
    <View
      style={styles.Card}
    >
      <Carousel
        width={width}
        itemWidth={width * 0.26}
        initialIndex={0}
        loop
        interval={5000}
        autoplay={isFocused}
        data={tinyCarouselData}
        renderItem={renderTinyItem}
        renderPagination={renderTinyPagination}
        inactiveClickable={true}
      />
    </View>
  </View>
}
