import React, { useEffect, useState } from 'react'
import { Image, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomButton, CustomImage, CustomText, LoadProgress, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'
import { config } from '@config'

import { makeStyles } from './drawer-kyc.styles'

const StatusIcon = [
  images['image_kyc_pending_next_icon'],
  images['image_kyc_pending_icon'],
  images['image_kyc_done_icon'],
  images['image_kyc_failed_alert_icon']
]

const InitialKycStatusList = [{
  StatusKey: 'address',
  StatusIcon: StatusIcon[0],
  StatusIconColor: false,
  StatusText: 'Address',
  StatusStep: 'Step 1',
  StatusSubText: false
},
{
  StatusKey: 'pan',
  StatusIcon: StatusIcon[1],
  StatusIconColor: false,
  StatusText: 'PAN Card',
  StatusStep: 'Step 2',
  StatusSubText: false
},
{
  StatusKey: 'bank',
  StatusIcon: StatusIcon[1],
  StatusIconColor: false,
  StatusText: 'Bank Account',
  StatusStep: 'Step 3',
  StatusSubText: false
}]

export interface DrawerKycProps {
}

/**
 * Describe your component here
 */
export const DrawerKyc: React.FunctionComponent<DrawerKycProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { kycRemainingSteps, kycStatus, kycUrl, kycButton } = store.UserStore

  const [isInitiatingKyc, SetIsInitiatingKyc] = useState(false)
  const [isLoadingKycDetails, setIsLoadingKycDetails] = useState(false)
  const [kycStatusList, setKycStatusList] = useState(InitialKycStatusList)
  const remainingSteps = kycRemainingSteps.kycRemainingStep

  const onNavigationStateChangeHandler = async (newNavState) => {
    if (newNavState.url.includes('/user/kyc/return')) {
      navigation.goBack()
      setIsLoadingKycDetails(true)
      await store.UserStore.getKycRemainingSteps()
      setIsLoadingKycDetails(false)
    }
  }

  const backPress = async () => {
    navigation.goBack()
    setIsLoadingKycDetails(true)
    await store.UserStore.getKycRemainingSteps()
    setIsLoadingKycDetails(false)
  }

  useEffect(() => {
    if (kycUrl.url) {
      navigation.navigate('BrowserView', {
        uri: kycUrl.url,
        title: 'Your KYC',
        onNavigationStateChange: onNavigationStateChangeHandler,
        avoidKeyboard: true,
        onBackButtonPress: backPress
        // injectedJavaScript: runFirst
      })
    }
    return () => {
      store.UserStore.resetUrl()
    }
  }, [kycUrl.url])

  const iconStatusHandler = ({ copyList, icon1, icon2, icon3, subTextColorIcon1, subTextColorIcon2, subTextColorIcon3 }) => {
    for (let item = 0; item < copyList.length; item++) {
      if (item === 0) {
        copyList[item].StatusIcon = StatusIcon[icon1]
        copyList[item].StatusIconColor = subTextColorIcon1
        copyList[item].StatusSubText = subTextColorIcon1
      } else if (item === 1) {
        copyList[item].StatusIcon = StatusIcon[icon2]
        copyList[item].StatusIconColor = subTextColorIcon2
        copyList[item].StatusSubText = subTextColorIcon2
      } else {
        copyList[item].StatusIcon = StatusIcon[icon3]
        copyList[item].StatusIconColor = subTextColorIcon3
        copyList[item].StatusSubText = subTextColorIcon3
      }
    }
    return copyList
  }

  const addressStatus = kycRemainingSteps.docDetails.address.documentStatus
  const panStatus = kycRemainingSteps.docDetails.pan.documentStatus
  const bankStatus = kycRemainingSteps.docDetails.bankDetails.documentStatus

  useEffect(() => {
    if (kycStatus) {
      const copyList = [...kycStatusList]
      let updatedList
      switch (remainingSteps) {
        case 2:
          updatedList = iconStatusHandler({
            copyList,
            icon1: 2,
            icon2: panStatus === 'not_started' ? 1 : panStatus === 'rejected' || panStatus === 'failed' ? 3 : 0,
            icon3: bankStatus === 'not_started' ? 1 : bankStatus === 'rejected' || bankStatus === 'failed' ? 3 : 0,
            subTextColorIcon1: true,
            subTextColorIcon2: false,
            subTextColorIcon3: false,
          })
          break
        case 1:
          updatedList = iconStatusHandler({
            copyList,
            icon1: 2,
            icon2: 2,
            icon3: bankStatus === 'not_started' ? 1 : bankStatus === 'rejected' || bankStatus === 'failed' ? 3 : 0,
            subTextColorIcon1: true,
            subTextColorIcon2: true,
            subTextColorIcon3: false,
          })
          break
        case 0:
          updatedList = iconStatusHandler({
            copyList,
            icon1: 2,
            icon2: 2,
            icon3: 2,
            subTextColorIcon1: true,
            subTextColorIcon2: true,
            subTextColorIcon3: true,
          })
          break
        default:
          updatedList = iconStatusHandler({
            copyList,
            icon1: addressStatus === 'not_started' ? 1 : addressStatus === 'rejected' || addressStatus === 'failed' ? 3 : 0,
            icon2: panStatus === 'not_started' ? 1 : panStatus === 'rejected' || panStatus === 'failed' ? 3 : 0,
            icon3: bankStatus === 'not_started' ? 1 : bankStatus === 'rejected' || bankStatus === 'failed' ? 3 : 0,
            subTextColorIcon1: false,
            subTextColorIcon2: false,
            subTextColorIcon3: false,
          })
      }
      setKycStatusList(updatedList)
    }
  }, [remainingSteps])

  const onNavigationHandler = async () => {
    if (remainingSteps) {
      SetIsInitiatingKyc(true)
      await store.UserStore.getKycUrl()
      SetIsInitiatingKyc(false)
    } else {
      navigation.navigate('DrawerKycDetailsModal')
    }
  }

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
    })
  }

  const goToFaqs = () => {
    const queryString = store.UserStore.getProfileQueryString()
    navigation.navigate('BrowserView', {
      uri: `${config.FAQ}?${queryString}`,
      title: 'FAQ',
      showHeader: false
    })
  }

  const getStatus = (index: number) => {
    switch (index) {
      case 0:
        return addressStatus === 'not_started' ? '' : addressStatus === 'rejected' || addressStatus === 'failed' ? '(Failed)' : addressStatus === 'review' || addressStatus === 'pending' ? '(Pending)' : '(Verified)'
      case 1:
        return panStatus === 'not_started' ? '' : panStatus === 'rejected' || panStatus === 'failed' ? '(Failed)' : panStatus === 'review' || panStatus === 'pending' ? '(Pending)' : '(Verified)'
      case 2:
        return bankStatus === 'not_started' ? '' : bankStatus === 'rejected' || bankStatus === 'failed' ? '(Failed)' : bankStatus === 'review' || bankStatus === 'pending' ? '(Pending)' : '(Verified)'
      default:
        return null
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      {isLoadingKycDetails ? (<LoadProgress visible={true} containerStyle={styles.Loader}/>)
        : <ScrollView>
          <View style={styles.imageContainer}>
            <Image style={styles.Image} source={require('./assets/kyc.png')} resizeMode='cover' />
          </View>
          <CustomText style={styles.KycStatusText}>KYC STATUS - {
            <CustomText style={[styles.KycStatusText, { color: kycRemainingSteps.kycStepStatus === 'success' ? colors.palette.green65 : colors.palette.yellow03 }]}>{kycRemainingSteps.kycStepStatus.toUpperCase()}</CustomText>}</CustomText>
          <View style={styles.TopIconContainer}>
            {
              kycStatusList.map((item, index) => <React.Fragment key={item.StatusKey}>
                <View style={styles.IconContainer}>
                  <CustomText style={styles.KycSteps}>{item.StatusStep}</CustomText>
                  <View style={[styles.Icon, { borderColor: item.StatusIconColor ? colors.palette.green65 : colors.palette.white }]}>{<CustomImage source={item.StatusIcon} height={40} width={40}/>}</View>
                  <CustomText style={styles.IconText}>{item.StatusText}</CustomText>
                  <CustomText style={styles.IconSubText}>{getStatus(index)}</CustomText>
                </View>
                {index < 2 &&
                <>
                  {item.StatusSubText
                    ? <View style={[styles.IconDivider, { borderColor: item.StatusSubText ? colors.palette.green22 : colors.palette.grey }]} />
                    : <View style={styles.Dashed}>
                      <CustomText ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - -
                        - - - - - - - - - - - - - -</CustomText>
                    </View>
                  }
                </>
                }</React.Fragment>)
            }
          </View>
          <View style={styles.ChangeButtonContainer}>
            <CustomText style={styles.KycStatusErrorMessage}>{remainingSteps !== 0 && kycRemainingSteps.message}</CustomText>
            <CustomButton
              title={kycButton.text}
              type='solid'
              disabled={isInitiatingKyc}
              style={[styles.ChangeButton, { backgroundColor: kycButton.color }]}
              titleStyle={styles.ChangeButtonText}
              onPress={onNavigationHandler}
              containerStyle={styles.ButtonRadius}
              isLoading={isInitiatingKyc}
            />
          </View>
          <View style={styles.KycFallBack}>
            <CustomText style={styles.KycFallBackText} numberOfLines={2}>
              {kycRemainingSteps.invoidFail && `${translate('accountApi.kycFallback')}`}
            </CustomText>
          </View>

          <View style={styles.ContactInfoButtonContainer}>
            <CustomButton
              onPress={goToFaqs}
              type={'outline'}
              title={'View FAQs'}
              style={styles.ContactInfoButton}
              titleStyle={styles.ContactInfoButtonTitle}
            />
            <CustomButton
              onPress={goToContactUs}
              type={'outline'}
              title={'Need Help?'}
              style={styles.ContactInfoButton}
              titleStyle={styles.ContactInfoButtonTitle}
            />
          </View>
        </ScrollView>
      }
    </View>
  )
})
