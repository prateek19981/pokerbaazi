import React, { useState, useRef, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import {
  CustomImage,
  CustomLottieView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  ReanimatedCarousel,
  CustomScrollView,
  CustomLinearGradient,
} from '@components'
import { Device, images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-instructions.styles'
import encashWinningLottie from '../../assets/encash-winning.json'
import unlockCashLottie from '../../assets/unlock-cash.json'
import { View, AppState, AppStateStatus } from 'react-native'
interface KycInstructionsProps {
  onClickLetsBegin: FunctionType
}
const data = [
  {
    lottie: encashWinningLottie,
    title: 'Make Bigger Deposits',
    description: `Without KYC, you can make a total deposit of upto ₹75k only. With KYC, you can deposit much more and go beyond.`,
  },
  {
    lottie: unlockCashLottie,
    title: 'Enjoy Faster Withdrawals',
    description: `Completing your KYC lets you withdraw your gameplay winnings and the transactions are safe, secured and verified.`,
  },
]
export const KycInstructions: React.FunctionComponent<KycInstructionsProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onClickLetsBegin } = props
  const [seedNumber, setSeedNumber] = useState(1)

  const [activeIndex, setActiveIndex] = useState(0)
  const lottieRef1 = useRef(null)
  const lottieRef2 = useRef(null)
  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      lottieRef1.current?.play()
      lottieRef2.current?.play()
      setSeedNumber(Math.random())
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  const onProgressChange = (_, activeItemIndex) => {
    activeItemIndex = Math.round(activeItemIndex) % data.length
    setActiveIndex(activeItemIndex)
  }
  const Pagination = () => {
    return (
      <View style={styles.PaginationContainer}>
        {data.map((_, index) => (
          <View key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
        ))}
      </View>
    )
  }

  return (
    <CustomScrollView bounces={false} contentContainerStyle={styles.KycInstructionsContainer}>
      <CustomLinearGradient colors={[colors.palette.blue04, colors.palette.blue38]} style={styles.KycInstructions}>
        <CustomText style={styles.KycInstructionsTitle}>Help Us Know You Better</CustomText>
        <CustomText style={styles.KycInstructionsSubTitle}>Complete Your KYC</CustomText>
        <CustomView style={styles.CarouselBox}>
          <ReanimatedCarousel
            loop={true}
            key={seedNumber}
            width={Device.screenWidth}
            autoPlay={true}
            autoPlayInterval={3000}
            height={272}
            data={data}
            renderItem={({ item, index }) => {
              const { title = '', lottie, description } = item
              return (
                <CustomView key={index} style={styles.LottieViewContainer}>
                  <CustomLottieView
                    ref={index === 0 ? lottieRef1 : lottieRef2}
                    source={lottie}
                    autoPlay={true}
                    duration={3000}
                    loop={true}
                    style={styles.LottieView}
                  />
                  <CustomText style={styles.LottieTitle} numberOfLines={1}>
                    {title}
                  </CustomText>
                  <CustomText style={styles.LottieDesc}>{description}</CustomText>
                </CustomView>
              )
            }}
            onProgressChange={onProgressChange}
          />
          <Pagination />
        </CustomView>

        {/* <CustomView style={styles.KycInstructionsBox}> */}
        {/*  <CustomText style={styles.KycInstructionsBoxTitle}>instructions</CustomText> */}
        {/*  <CustomView style={styles.FlexDirectionRow}> */}
        {/*    <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText> */}
        {/*    <CustomText style={styles.KycInstructionsText}>{`Keep your Aadhaar and PAN card handy`}</CustomText> */}
        {/*  </CustomView> */}
        {/*  <CustomView style={styles.FlexDirectionRow}> */}
        {/*    <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText> */}
        {/*    <CustomText style={styles.KycInstructionsText}>{`Keep your front camera clean for Selfie image`}</CustomText> */}
        {/*  </CustomView> */}
        {/*  <CustomView style={styles.FlexDirectionRow}> */}
        {/*    <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText> */}
        {/*    <CustomText style={styles.KycInstructionsText}>{`Make sure you have a stable internet`}</CustomText> */}
        {/*  </CustomView> */}
        {/* </CustomView> */}
        <CustomView style={styles.BottomAction}>
          <CustomTouchableOpacity onPress={onClickLetsBegin} style={styles.LetsBeginButton}>
            <CustomText style={styles.LetsBeginButtonText}>{`Let's Begin!`}</CustomText>
          </CustomTouchableOpacity>
          <CustomView style={styles.ButtonHelpText}>
            <CustomImage source={images['image_kyc_flash']} style={styles.FlashIcon} />
            <CustomText style={styles.TakeLessThanText}>
              {'KYC completion on PokerBaazi is automated through Digilocker and takes less than 5 minutes.'}
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
    </CustomScrollView>
  )
})
