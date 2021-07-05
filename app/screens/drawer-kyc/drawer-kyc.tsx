import * as React from 'react'
import { useEffect, useState } from 'react'
import { Image, InteractionManager, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { LoadProgress, ScreenHeader, Button } from '@components'
import { styles } from './drawer-kyc.styles'
import { colors, fonts } from '@theme'

import PendingNextStep from './assets/pending-next-step.svg'
import Pending from './assets/pending.svg'
import DoneWhiteCheck from './assets/done-white-check.svg'
import Failed from './assets/alert-triangle.svg'

import { useStores } from '@models'
import { Device } from '../../utils/device'
import { translate } from '../../i18n'
import { STEPS } from './kyc-status'
import { types } from 'mobx-state-tree'
import { string } from 'react-native-redash'

const ScreenID = 'KYC'

const StatusIcon = [
  <PendingNextStep key={'PendingNextStep'} />,
  <Pending key={'Pending'} />,
  <DoneWhiteCheck key={'DoneWhiteCheck'} />,
  <Failed key={'Failed'} />,
]

const StatusIconColor = [
  colors.palette.white,
  colors.palette.green65,
]

const StatusIconSubText = [
  '(pending)',
  '(failed)',
  '(verified)',
]

const InitialKycStatusList = [{

  StatusIcon: StatusIcon[0],
  StatusIconColor: false,
  StatusText: 'Address',
  StatusStep: 'Step 1',
  StatusSubText: false,
},
{
  StatusIcon: StatusIcon[1],
  StatusIconColor: false,
  StatusText: 'PAN Card',
  StatusStep: 'Step 2',
  StatusSubText: false,
},
{
  StatusIcon: StatusIcon[1],
  StatusIconColor: false,
  StatusText: 'Bank Account',
  StatusStep: 'Step 3',
  StatusSubText: false,
}]

export interface DrawerKycProps {
}

/**
 * Describe your component here
 */
export const DrawerKyc: React.FunctionComponent<DrawerKycProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const {
    getKycUrl,
    getKycRemainingSteps,
    kycRemainingSteps,
    kycStatus,
    kycUrl,
    resetUrl,
    kycButton,
    documentComment,
  } = rootStore.UserStore
  const [isInitiatingKyc, SetIsInitiatingKyc] = useState(false)
  const [isLoadingKycDetails, setIsLoadingKycDetails] = useState(true)
  const [kycStatusList, setKycStatusList] = useState(InitialKycStatusList)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingKycDetails(true)
        await getKycRemainingSteps(ScreenID)
        setIsLoadingKycDetails(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const onNavigationStateChangeHandler = async (newNavState) => {
    if (newNavState.url.includes('/user/kyc/return')) {
      navigation.goBack()
      setIsLoadingKycDetails(true)
      await getKycRemainingSteps(ScreenID)
      setIsLoadingKycDetails(false)
    }
  }

  // const runFirst = `
  //     document.body.style.backgroundColor = 'red';
  //     setTimeout(function() { window.alert('hi') }, 2000);
  //     true;
  //     document.querySelector('.continue-btn').click(function(){
  //     alert('1');
  //     navigation.goBack();
  // })`

  useEffect(() => {
    if (kycUrl.url) {
      navigation.navigate('BrowserView', {
        uri: kycUrl.url,
        title: 'Your KYC',
        onNavigationStateChange: onNavigationStateChangeHandler,
        avoidKeyboard: true,
        // injectedJavaScript: runFirst
      })
    }
    return () => {
      resetUrl()
    }
  }, [kycUrl.url])

  const iconStatusHandler = ({
    copyList,
    icon1,
    icon2,
    icon3,
    subTextColorIcon1,
    subTextColorIcon2,
    subTextColorIcon3,
  }) => {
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

  const addressDoc = kycRemainingSteps.docDetails.address.documentStatus
  const panDoc = kycRemainingSteps.docDetails.pan.documentStatus
  const bankDoc = kycRemainingSteps.docDetails.bankDetails.documentStatus

  useEffect(() => {
    if (kycStatus) {
      const copyList = [...kycStatusList]
      let updatedList
      switch (kycRemainingSteps.kycRemainingStep) {
        case 2:
          updatedList = iconStatusHandler({
            copyList,
            icon1: 2,
            icon2: panDoc.toLowerCase() === 'failed' ? 3 : 0,
            icon3: 1,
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
            icon3: addressDoc.toLowerCase() === 'failed' ? 3 : 0,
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
            icon1: addressDoc.toLowerCase() === 'failed' ? 3 : 0,
            icon2: 1,
            icon3: 1,
            subTextColorIcon1: false,
            subTextColorIcon2: false,
            subTextColorIcon3: false,
          })
      }
      setKycStatusList(updatedList)
    }
  }, [kycRemainingSteps.kycRemainingStep])

  const onNavigationHandler = async () => {
    if (kycRemainingSteps.kycRemainingStep) {
      SetIsInitiatingKyc(true)
      await getKycUrl(ScreenID)
      SetIsInitiatingKyc(false)
    } else {
      navigation.navigate('DrawerKycDetailsModal')
    }
  }

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  const goToFaqs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/faq',
      title: 'FAQ',
    })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      {isLoadingKycDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView>
          <View style={styles.imageContainer}>
            <Image style={styles.Image} source={require('./assets/kyc.png')} resizeMode='cover' />
          </View>
          <Text style={styles.KycStatusText}>KYC STATUS - {
            <Text style={[styles.KycStatusText, { color: colors.palette.yellow03 }]}>{(kycRemainingSteps.kycStepStatus).toUpperCase()}</Text>}</Text>
          <View style={styles.TopIconContainer}>
            {
              kycStatusList.map((item, index) => <React.Fragment key={item.StatusText}>
                <View style={styles.IconContainer}>
                  <Text style={styles.KycSteps}>{item.StatusStep}</Text>
                  <View style={[styles.Icon, { borderColor: item.StatusIconColor ? colors.palette.green65 : colors.palette.white }]}>{item.StatusIcon}</View>
                  <Text style={styles.IconText}>{item.StatusText}</Text>
                  <Text style={styles.IconSubText}>{
                    (item.StatusText === 'Address' && `(${addressDoc[0].toUpperCase() + addressDoc.slice(1)})`) ||
                    (item.StatusText === 'PAN Card' && `(${panDoc[0].toUpperCase() + panDoc.slice(1)})`) ||
                    (item.StatusText === 'Bank Account' && `(${bankDoc[0].toUpperCase() + bankDoc.slice(1)})`)
                  }</Text>
                </View>
                {index < 2 &&
                <>
                  {item.StatusSubText
                    ? <View style={[styles.IconDivider, { borderColor: item.StatusSubText ? colors.palette.green22 : colors.palette.grey }]} />
                    : <View style={styles.Dashed}>
                      <Text ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - -
                        - - - - - - - - - - - - - -</Text>
                    </View>
                  }
                </>
                }</React.Fragment>)
            }
          </View>
          <View style={styles.ChangeButtonContainer}>
            <Text style={styles.KycStatusErrorMessage}>{kycRemainingSteps.kycRemainingStep !== 0 && kycRemainingSteps.message}</Text>
            <Button
              title={kycButton.text}
              type='solid'
              raised={true}
              disabled={isInitiatingKyc}
              buttonStyle={[styles.ChangeButton, { backgroundColor: kycButton.color }]}
              titleStyle={styles.ChangeButtonText}
              onPress={onNavigationHandler}
              containerStyle={styles.ButtonRadius}
              loading={isInitiatingKyc}
            />
          </View>
          <View style={styles.KycFallBack}>
            <Text style={styles.KycFallBackText}>
              {(addressDoc === 'failed' || panDoc === 'failed' || bankDoc === 'failed') && `${translate('accountApi.kycFallback')}`}
            </Text>
          </View>

          <View style={styles.ContactInfoButtonContainer}>
            <Button
              onPress={goToFaqs}
              type={'outline'}
              title={'View FAQs'}
              buttonStyle={styles.ContactInfoButton}
              titleStyle={styles.ContactInfoButtonTitle}
            />
            <Button
              onPress={goToContactUs}
              type={'outline'}
              title={'Need Help?'}
              buttonStyle={styles.ContactInfoButton}
              titleStyle={styles.ContactInfoButtonTitle}
            />
          </View>
        </ScrollView>}
    </View>
  )
})
