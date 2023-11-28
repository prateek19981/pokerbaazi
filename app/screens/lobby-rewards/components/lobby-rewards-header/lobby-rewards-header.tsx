import React, { useCallback, useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { useIsFocused } from '@react-navigation/native'
import { observer } from "mobx-react-lite"
import Share from "react-native-share"

import { CardView, Carousel, CustomLinearGradient, CustomImage, CustomText, CustomTouchableOpacity, Icon, Pagination } from '@components'
import { convertNumberToCommasKLC, CustomSvg, Device, generateBranchObjectLink, images, REDIRECTION_TYPE } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { ErrorHandler } from '@services'
import { config } from '@config'
import { TabNames } from '@constants'

import ShareIcon from '../../assets/share.svg'

import { CommonStyles, styles } from './lobby-rewards-header.styles'

export interface LobbyRewardsHeaderProps {
  balance?: any
  route?: {
    params: {
      tab?: string
    }
  }
  setActiveTab: (tab) => void
  headerCarouselBenefits: any,
  setActiveOffsetCard: (offset) => void,
  activeTab: any
}

export const LobbyRewardsHeader: React.FunctionComponent<LobbyRewardsHeaderProps> = observer((props) => {

  const { balance, setActiveTab, headerCarouselBenefits, setActiveOffsetCard, activeTab } = props
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()

  const { referralCode } = store.ReferralStore

  const width = Device.screenWidth

  const [carouselData, setCarouselData] = useState([])

  const navigatingScreens = {
    browser: 'BrowserView',
    store: 'Store'
  }

  const tabsIndexMapping = {
    "Diamond Rewards": 1,
    "Claim Prizes": 5,
    "Weekly Bonus": 9,
    "Diamond Powerups": 11,
    "Exclusive Benefits": 17,
    "Tournament Fee Waiver": 13,
  }

  const formatCarouselData = () => {
    const tempCarouselData = headerCarouselBenefits.map((item, index) => {
      return (
        {
          id: index + 1,
          icon: item.image3x,
          iconName: item.title,
        }
      )
    })
    setCarouselData(tempCarouselData)
  }

  useEffect(() => {
    if (headerCarouselBenefits) {
      formatCarouselData()
    }
  }, [headerCarouselBenefits])

  const handleCarouselTabClick = async(item) => {
    if (activeTab !== TabNames.STATUS) {
      await setActiveTab(TabNames.STATUS)
    }
    setActiveOffsetCard(Object.prototype.hasOwnProperty.call(tabsIndexMapping, item.iconName) ? tabsIndexMapping[item.iconName] : 0)
  }

  const renderTinyItem = ({ item }) => {
    return <CardView style={styles.CardContainer} isTouchable={true} onPress={() => handleCarouselTabClick(item)}>
      <View style={styles.IconContainer}>
        <CustomImage source={{ uri: item.icon }} style={item.title === 'Monthly Diamonds' ? styles.CarouselImage1 : styles.CarouselImage2} />
      </View>
      <CustomText style={styles.CarouselLabel}>{item.iconName}</CustomText>
    </CardView>
  }

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => { return (<Pagination animatedIndex={animatedIndex} total={data.length} />) }, [])

  const referShareTitle = translate(`inviteAndEarn.referShareTitle`)
  const referShareMessage = translate(`inviteAndEarn.referShareMessageMoreOption`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referLinkTitle = translate(`inviteAndEarn.referLinkTitle`)
  const referLinkDescription = translate(`inviteAndEarn.referLinkDescription`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referShareCustomMetadata = {
    'redirection_type': REDIRECTION_TYPE.SCREEN,
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referralCode,
  }

  const onShare = async () => {
    try {
      const branchObjectLink: any = await generateBranchObjectLink(
        referLinkTitle,
        referLinkDescription,
        referShareCustomMetadata,
        translate(`inviteAndEarn.branchShareReferFeature`),
        translate(`inviteAndEarn.branchShareReferGenericChannel`),
        translate(`inviteAndEarn.branchShareReferCampaign`),
        translate(`inviteAndEarn.branchShareReferDesktopUrl`)
      )
      await Share.open({
        message: referShareMessage.replace('__LINK__', branchObjectLink.url),
        title: referShareTitle,
      })
    } catch (error) {
      ErrorHandler.log(`Share my app using refer and earn button: ${error}`)
    }
  }

  return <View style={styles.HeaderContainer}>
    <View style={styles.Ellipse}>
      <CustomLinearGradient start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[colors.palette.blue40, colors.palette.blue04, colors.palette.blue40]}
        style={styles.EllipseGradient}
      />
      <View style={styles.ShareIcon}><CustomTouchableOpacity onPress={onShare}><ShareIcon /></CustomTouchableOpacity></View>
      <View style={CommonStyles.Center}>
        <View style={CommonStyles.RowCenter}>
          <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
          <CustomText style={styles.DiamondValue}>{`${balance ? convertNumberToCommasKLC(balance) : 0}`}</CustomText>
        </View>
        <CustomTouchableOpacity style={CommonStyles.RowCenter} onPress={() => setActiveTab('store')}>
          <CustomText style={styles.TotalDiamondsText}>Total Diamonds</CustomText>
          <Icon name={'more-arrow'} size={14} color={colors.palette.white} />
        </CustomTouchableOpacity>
      </View>
      <CustomImage source={images['image_ellipse_reward_icon']}
        style={styles.EllipseBGImage}
        resizeMode='contain' />
    </View>
    <View style={styles.ExclusiveBenefitsContainer}>
      <View style={styles.OverViewExclusiveTextContainer}>
        <CustomText style={styles.OverViewText}>OVERVIEW OF</CustomText>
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
          <CustomText style={styles.ExclusiveBenefitsText}>EXCLUSIVE BENEFITS</CustomText>
        </View>
      </View>
      <CustomTouchableOpacity
        onPress={() => {
          const queryString = store.UserStore.getProfileQueryString()
          navigation.navigate(navigatingScreens.browser, {
            uri: `${config.FAQ}?${queryString}`,
            title: 'View All',
            showHeader: false
          })
        }}>
        <CustomText style={styles.ViewAllText}>View All</CustomText>
      </CustomTouchableOpacity>
    </View>
    <View style={styles.Card}>
      {
        carouselData && carouselData.length
          ? <Carousel
            width={width}
            itemWidth={width * 0.26}
            initialIndex={0}
            loop
            interval={5000}
            autoplay={isFocused}
            data={carouselData}
            renderItem={renderTinyItem}
            renderPagination={renderTinyPagination}
            inactiveClickable={true}
          />
          : null
      }
    </View>
  </View>
})
