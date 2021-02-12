import * as React from "react"
import { View, Text, Image, ScrollView, InteractionManager } from 'react-native'
import { observer } from "mobx-react-lite"
import { useNavigation } from '@react-navigation/native'
import { useCallback, useEffect, useState } from 'react'
import { Button } from 'react-native-elements'
import { WebView } from 'react-native-webview';

import { LoadProgress, ScreenHeader, useToaster } from '@components'
import { styles } from './drawer-kyc.styles'

import PendingNextStep from './assets/pending-next-step.svg'
import Pending from './assets/pending.svg'
import DoneWhiteCheck from './assets/done-white-check.svg'

import { useStores } from '@models'
import { URL } from '../static-screen-urls'
import { colors } from '@theme'

const ScreenID = 'KYC'

const StatusIcon = [
  <PendingNextStep key={1}/>,
  <Pending key={2}/>,
  <DoneWhiteCheck key={3}/>
]

const StatusIconColor = [
  colors.palette.white,
  colors.palette.green65
]

const StatusIconSubText = [
  '(pending)',
  '(verified)'
]

const KycStatusList = [{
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

  const { getKycUrl, getKycRemainingSteps, kycRemainingStep = 4, kycStatus, kycUrl, removeOldUrl } = rootStore.UserStore

  const [isInitiatingKyc, SetIsInitiatingKyc] = useState(false)
  const [isLoadingKycDetails, setIsLoadingKycDetails] = useState(true)
  const [kycList, setKycList] = useState(KycStatusList)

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

  const onNavigationHandler = (newNavState) => {
    if (newNavState.url.includes('/user/kyc/return')) {
      navigation.goBack()
      getKycRemainingSteps(ScreenID)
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
    if (kycUrl) {
      navigation.navigate('BrowserView', {
        uri: kycUrl,
        title: 'Your KYC',
        onNavigationStateChange: onNavigationHandler,
        // injectedJavaScript: runFirst
      })
    }
    return () => {
      removeOldUrl()
    }
  }, [kycUrl])

  const iconHandler = (iconList, iconType1, iconType2, iconType3, iconSubTextColor1, iconSubTextColor2, iconSubTextColor3) => {
    for (let item = 0; item < iconList.length; item++) {
      if (item === 0) {
        iconList[item].StatusIcon = StatusIcon[iconType1]
        iconList[item].StatusIconColor = iconSubTextColor1
        iconList[item].StatusSubText = iconSubTextColor1
      } else if (item === 1) {
        iconList[item].StatusIcon = StatusIcon[iconType2]
        iconList[item].StatusIconColor = iconSubTextColor2
        iconList[item].StatusSubText = iconSubTextColor2
      } else {
        iconList[item].StatusIcon = StatusIcon[iconType3]
        iconList[item].StatusIconColor = iconSubTextColor3
        iconList[item].StatusSubText = iconSubTextColor3
      }
    }
    return iconList
  }

  useEffect(() => {
    if (kycStatus) {
      const copyList = [...kycList]
      let newList
      switch (kycRemainingStep) {
        case 3:
          newList = iconHandler(copyList, 0, 1, 1, false, false, false)
          break
        case 2:
          newList = iconHandler(copyList, 2, 0, 1, true, false, false)
          break
        case 1:
          newList = iconHandler(copyList, 2, 2, 0, true, true, false)
          break
        case 0:
          newList = iconHandler(copyList, 2, 2, 2, true, true, true)
          break
        default:
          newList = iconHandler(copyList, 0, 1, 1, false, false, false)
      }
      setKycList(newList)
    }
  }, [kycRemainingStep])

  const navigationHandler = async () => {
    if (kycRemainingStep !== 0) {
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
        <View style={styles.TopIconContainer}>
          {
            kycList.map((item, index) => <React.Fragment key={item.StatusText}><View style={styles.IconContainer}>
              <View style={[styles.Icon, { borderColor: item.StatusIconColor ? colors.palette.green65 : colors.palette.white }]}>{item.StatusIcon}</View>
              <Text style={styles.IconText}>{item.StatusText}</Text>
              <Text style={styles.IconSubText}>{item.StatusSubText ? '(verified)' : '(pending)'}</Text>
            </View>
            {index < 2 && <View style={[styles.IconDivider, { borderStyle: item.StatusSubText ? 'solid' : 'dashed', borderColor: item.StatusSubText ? colors.palette.green22 : colors.palette.grey }]}/>}</React.Fragment>)
          }
        </View>
        <View style={styles.ChangeButtonContainer}>
          <Button
            title= {kycRemainingStep !== 0 ? "START YOUR KYC NOW" : 'VIEW YOUR KYC DETAILS'}
            type="solid"
            raised={true}
            disabled={isInitiatingKyc}
            buttonStyle={[styles.ChangeButton, { backgroundColor: kycRemainingStep !== 0 ? colors.palette.green22 : colors.palette.blue04 }]}
            titleStyle={styles.ChangeButtonText}
            onPress={navigationHandler}
            containerStyle={styles.ButtonRadius}
            loading={isInitiatingKyc}
          />
        </View></ScrollView>}
    </View>
  )
})
