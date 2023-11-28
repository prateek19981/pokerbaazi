import React, { memo, useCallback, useRef } from 'react'
import { View, ViewStyle, ImageBackground } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

import { CardView, Carousel, Pagination, CustomImage, CustomTouchableOpacity, CustomText } from '@components'
import { images, Device, CaptureShot, RNShare } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { ErrorHandler } from '@services'

import TopArrow from '../../../../assets/top-arrow.svg'

import { styles } from './rewards-carousel.styles'

export interface RewardsCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
  carouselData?: any,
  onClaim: (modalData, modalType) => void
}

const RewardsCarouselComponent: React.FunctionComponent<RewardsCarouselProps> = (props) => {

  const rootStore = useStores()
  const { statusBenefitData } = rootStore.MyRewardStore
  const width = Device.screenWidth
  const claimButtonRef = useRef<View>(null)
  const viewShotRef = useRef(null)
  const { onClaim } = props

  const isFocused = useIsFocused()

  const onShare = useRef(async (item: any) => {
    claimButtonRef.current.setNativeProps({ opacity: 0 })
    viewShotRef.current.capture().then(uri => {
      claimButtonRef.current.setNativeProps({ opacity: 1 })
      const options = {
        title: 'PokerBaazi.com',
        url: Device.isAndroid ? 'file://' + uri : uri,
        type: 'image/jpeg',
        message: item.shareableMessage
      }
      RNShare.open(options)
        .then(() => {})
        .catch(err => { ErrorHandler.log(`CaptureShot error : ${err}`) })
    }).catch(err => {
      ErrorHandler.log("Error", err)
    })
  }).current

  const renderTinyItem = ({ item }) => {
    const claimButtonState = statusBenefitData.data && statusBenefitData.data?.diamondBalance < item.diamondsRequired

    return <CaptureShot.ViewShot ref={viewShotRef} options={{ format: "jpg", quality: 0.9 }}>
      <View style={styles.CardViewContainer}>
        <ImageBackground
          source={{ uri: item.backgroundImage3x }}
          style={styles.CardViewGradient}
        >
          <CustomTouchableOpacity style={styles.TopArrow} onPress={() => onShare(item)}>
            <TopArrow />
          </CustomTouchableOpacity>
          <View style={styles.ProductImageContainer}>
            <CustomImage resizeMode={'contain'} source={{ uri: item.image3x }} style={styles.ProductImage}/>
          </View>
          <CustomText style={[styles.ProductText1, { color: item.titleTextColor }]}>{item.title}</CustomText>
          <CustomText style={[styles.ProductText2, { color: item.subTitleTextColor }]}>{item.subTitle}</CustomText>
          <View style={styles.ButtonContainer} ref={claimButtonRef}>
            <View style={[styles.RewardsPointsContainer, { backgroundColor: item.diamondBtnBgColor }]}>
              <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
              <CustomText style={[styles.ProductPointsText, { color: item.diamondBtnTextColor }]}>{item.diamondsRequired}</CustomText>
            </View>
            <CardView style={[styles.ClaimButton, { backgroundColor: claimButtonState ? colors.palette.white48 : colors.palette.white }]} onPress={() => onClaim(item, item.rewardDeliveryType)} isTouchable={true} disabled={claimButtonState}>
              <CustomText style={styles.ClaimButtonText}>Claim</CustomText>
            </CardView>
          </View>
        </ImageBackground>
      </View>
    </CaptureShot.ViewShot>
  }

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => (
      <View style={styles.PaginationContainer}>
        <Pagination animatedIndex={animatedIndex} total={data.length} />
      </View>
    ),
    [],
  )

  return (
    <Carousel
      width={width}
      itemWidth={width * 0.37}
      initialIndex={0}
      autoplay={isFocused}
      loop
      interval={5000}
      data={props.carouselData}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
      inactiveClickable={true}
    />
  )
}

export const RewardsCarousel = memo(RewardsCarouselComponent)
