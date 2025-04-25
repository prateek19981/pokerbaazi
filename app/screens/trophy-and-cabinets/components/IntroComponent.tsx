import { getImage, SVGS } from '@assets'
import { CustomImage, CustomImageBackground, CustomText, CustomView, IconHeader } from '@components'
import { colors, fonts } from '@theme'
import { translate } from '@translate'
import { Device } from '@utils'
import React from 'react'
import { StyleSheet } from 'react-native'
import Animated, { FadeOut } from 'react-native-reanimated'
import { styles } from '../trophy-and-cabinet.styles'
import { HEADER_HEIGHT } from '@constants'

const introStyles = StyleSheet.create({
  IntroBackgroundContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    height: Device.screenHeight,
    width: Device.windowWidth,
    top: -HEADER_HEIGHT,
    backgroundColor: colors.palette.brown199
  },
  IntroContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    height: Device.screenHeight,
    width: Device.windowWidth,
    backgroundColor: colors.palette.brown199,
    top: -HEADER_HEIGHT
  },
  IntroTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,

    marginBottom: 8
  },
  IntroTextOne: {
    color: colors.palette.yellow197,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 28
  },
  IntroTextTwo: {
    color: colors.palette.yellow197,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 28
  },
  IconStyle: { color: colors.palette.yellow72, height: 20, width: 20, transform: [{ scale: 2 }] }
})

export const IntroComponent: React.FC = () => (
  <Animated.View style={StyleSheet.absoluteFillObject} exiting={FadeOut.duration(400)}>
    <CustomView style={introStyles.IntroBackgroundContainer}>
      <CustomView style={styles.MainContainer}>
        <CustomImageBackground source={getImage('trophy_wooden_header')} style={styles.Header} resizeMode="cover">
          <CustomView style={styles.HeaderContainer}>
            <CustomView style={styles.BackButtonContainer}>
              <IconHeader
                icon="ios-arrow-forward"
                size={24}
                color={colors.palette.yellow072}
                style={{ transform: [{ rotate: '180deg' }] }}
              />
            </CustomView>
            <CustomView style={styles.CenterContainer}>
              <CustomImage
                source={getImage('trophy_my_cabinet_header')}
                style={styles.HeaderHeading}
              />
            </CustomView>
            <CustomView style={styles.GradientBoxIntro}/>
          </CustomView>
        </CustomImageBackground>

        <CustomView style={styles.CabinetImage}>
          <CustomImage source={getImage('trophy_background_image_new')} style={styles.BackGroundImage} />
          <CustomView style={styles.CabinetSection}>
            <CustomImage source={getImage('trophy_empty_cabinet_shelf')} style={styles.SelfImage} resizeMode={'cover'} />
            <CustomView
              style={{
                paddingHorizontal: Device.horizontalScale(9),
                paddingBottom: Device.horizontalScale(1),
                paddingTop: Device.horizontalScale(9),
                height: Device.horizontalScale(Device.screenHeight / 2.0)
              }}
            >
              <CustomView style={styles.CabinetDropSection} />
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.CarouselContainer}>
          <CustomView style={styles.Carousel}>
            <CustomView style={styles.DraggableContainer}>
              <CustomView style={styles.Image} />
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.StageImageContainer} />
      </CustomView>
    </CustomView>

    <Animated.View style={introStyles.IntroContainer}>
      <CustomView style={introStyles.IntroTextContainer}>
        <SVGS.Shine style={introStyles.IconStyle} />
        <CustomText style={introStyles.IntroTextOne}>{translate('trophyAndCabinet.setUp')}</CustomText>
        <SVGS.Shine style={introStyles.IconStyle} />
      </CustomView>
      <CustomText style={introStyles.IntroTextTwo}>{translate('trophyAndCabinet.yourCabinet')}</CustomText>
    </Animated.View>
  </Animated.View>
)
