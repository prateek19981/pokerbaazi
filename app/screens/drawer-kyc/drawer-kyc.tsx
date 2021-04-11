import * as React from "react"
import { View, Text, Image, ScrollView, InteractionManager } from 'react-native'
import { observer } from "mobx-react-lite"
import { useNavigation } from '@react-navigation/native'
import { useCallback, useEffect, useState } from 'react'
import { Button } from 'react-native-elements'

import { LoadProgress, ScreenHeader, useToaster } from '@components'
import { styles } from './drawer-kyc.styles'
import { colors } from '@theme'

import PendingNextStep from './assets/pending-next-step.svg'
import Pending from './assets/pending.svg'
import DoneWhiteCheck from './assets/done-white-check.svg'

import { useStores } from '@models'

const ScreenID = 'KYC'

const StatusIcon = [
  <PendingNextStep key={'PendingNextStep'}/>,
  <Pending key={'Pending'}/>,
  <DoneWhiteCheck key={'DoneWhiteCheck'}/>
]

const StatusIconColor = [
  colors.palette.white,
  colors.palette.green65
]

const StatusIconSubText = [
  '(pending)',
  '(verified)'
]

const InitialKycStatusList = [{
  StatusIcon: StatusIcon[0],
  StatusIconColor: false,
  StatusText: 'Address',
  StatusSubText: false
},
{
  StatusIcon: StatusIcon[1],
  StatusIconColor: false,
  StatusText: 'PAN Card',
  StatusSubText: false
},
{
  StatusIcon: StatusIcon[1],
  StatusIconColor: false,
  StatusText: 'Bank Account',
  StatusSubText: false
}]

export interface DrawerKycProps {
}

/**
 * Describe your component here
 */
export const DrawerKyc: React.FunctionComponent<DrawerKycProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const { getKycUrl, getKycRemainingSteps, kycRemainingSteps, kycStatus, kycUrl, resetUrl } = rootStore.UserStore

  const [isInitiatingKyc, SetIsInitiatingKyc] = useState(false)
  const [isLoadingKycDetails, setIsLoadingKycDetails] = useState(true)
  const [kycStatusList, setKycStatusList] = useState(InitialKycStatusList)

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)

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
        avoidKeyboard: true
        // injectedJavaScript: runFirst
      })
    }
    return () => {
      resetUrl()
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

  useEffect(() => {
    if (kycStatus) {
      const copyList = [...kycStatusList]
      let updatedList
      switch (kycRemainingSteps.kycRemainingStep) {
        case 2:
          updatedList = iconStatusHandler({ copyList, icon1: 2, icon2: 0, icon3: 1, subTextColorIcon1: true, subTextColorIcon2: false, subTextColorIcon3: false })
          break
        case 1:
          updatedList = iconStatusHandler({ copyList, icon1: 2, icon2: 2, icon3: 0, subTextColorIcon1: true, subTextColorIcon2: true, subTextColorIcon3: false })
          break
        case 0:
          updatedList = iconStatusHandler({ copyList, icon1: 2, icon2: 2, icon3: 2, subTextColorIcon1: true, subTextColorIcon2: true, subTextColorIcon3: true })
          break
        default:
          updatedList = iconStatusHandler({ copyList, icon1: 0, icon2: 1, icon3: 1, subTextColorIcon1: false, subTextColorIcon2: false, subTextColorIcon3: false })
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      {isLoadingKycDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView><View style={styles.imageContainer}>
          <Image style={styles.Image} source={require('./assets/kyc.png')} resizeMode="cover"/>
        </View>
        <Text style={styles.KycStatusText}>YOUR CURRENT KYC STATUS !</Text>
        {kycRemainingSteps.kycStepStatus.toLowerCase() === 'failed' ? <Text style={styles.KycStatusErrorMessage}>{kycRemainingSteps.message}</Text> : null}
        <View style={styles.TopIconContainer}>
          {
            kycStatusList.map((item, index) => <React.Fragment key={item.StatusText}><View style={styles.IconContainer}>
              <View style={[styles.Icon, { borderColor: item.StatusIconColor ? colors.palette.green65 : colors.palette.white }]}>{item.StatusIcon}</View>
              <Text style={styles.IconText}>{item.StatusText}</Text>
              <Text style={styles.IconSubText}>{item.StatusSubText ? '(verified)' : '(pending)'}</Text>
            </View>
            {index < 2 &&
              <>
                { item.StatusSubText ? <View style={[styles.IconDivider, { borderColor: item.StatusSubText ? colors.palette.green22 : colors.palette.grey }]}/>
                  : <View style={styles.Dashed}>
                    <Text ellipsizeMode="clip" numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - - - - - - - - - - - - - - - -</Text>
                  </View>
                }
              </>
            }</React.Fragment>)
          }
        </View>
        <View style={styles.ChangeButtonContainer}>
          <Button
            title= {kycRemainingSteps.kycRemainingStep === 3 ? "START YOUR KYC NOW" : kycRemainingSteps.kycRemainingStep > 0 ? 'COMPLETE YOUR KYC NOW' : 'VIEW YOUR KYC DETAILS'}
            type="solid"
            raised={true}
            disabled={isInitiatingKyc}
            buttonStyle={[styles.ChangeButton, { backgroundColor: kycRemainingSteps.kycRemainingStep ? colors.palette.green22 : colors.palette.blue04 }]}
            titleStyle={styles.ChangeButtonText}
            onPress={onNavigationHandler}
            containerStyle={styles.ButtonRadius}
            loading={isInitiatingKyc}
          />
        </View></ScrollView>}
    </View>
  )
})
