import React, { useEffect, useRef } from 'react'
import { Text, View, FlatList } from 'react-native'

import { CustomImage, CustomImageBackground, LoadProgress, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, ScrollView } from '@utils'
import { styles } from './expired-target-details.styles'
import { colors, fonts } from '@theme'
import { ExpiredTargetMilestoneList } from './components/expired-target-milestone-list/expired-target-milestone-list'
import { TargetClaimDetail } from './components/target-claim-detail/target-claim-detail'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface ExpiredTargetDetailsProps {
  route: {params: {targetId: number | string}}
 }

export const ExpiredTargetDetails : React.FunctionComponent<ExpiredTargetDetailsProps> = observer((props) => {
  const store = useStores()
  const params = props.route.params || {targetId: 0}
  const { targetDetails, isLoadingTargetDetails, milestoneDetails } = store.PersonalisedTargetStore

  const { toDate = '', totalCoinsEarned = 0, totalClaimsCount = 0, totalClaimedPrizeAmount = 0 } = targetDetails

  useEffect(() => {
    params?.targetId && store.PersonalisedTargetStore.fetchTargetDetails(params?.targetId)
  }, [params])

  const renderExpiredTargetMilestone = (item) => {
    return <ExpiredTargetMilestoneList {...item} />
  }

  const keyExtractor = useRef((item, index) => `expired-target-${item}-${index}`).current

  const milestoneSeprator = useRef(() => <View style={{
    width: 16
  }} />).current

  return (
        <CustomImageBackground source={images['expired_details_bg']} style={{
          flex: 1
        }}>
            <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
            {isLoadingTargetDetails
              ? <LoadProgress visible={true} /> : (
          <>
            <View style={styles.ExpiringContainer}>
                <CustomImage source={images['close_circle_icon']} style={styles.CloseIcon} />
               <Text style={styles.ExpiringText}>
                    Expired on <Text style={styles.ExpiryText}>{formatDate(toDate, DATE_FORMAT.DD_MMMM_YYYY)}</Text>
               </Text>
            </View>
            <View style={{
              marginTop: 29,
            }}>
                <Text style={{
                  fontSize: 14,
                  lineHeight: 16.8,
                  color: colors.palette.greyE9E,
                  textAlign: 'center'
                }}>Prize claimed</Text>
                <View style={{
                  marginTop: 4,
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'row',
                }}>
                    <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={{
                      width: 36,
                      height: 32
                    }} />
                    <Text style={{
                      fontSize: 32,
                      lineHeight: 38.4,
                      color: colors.palette.white,
                      fontFamily: fonts.semibold,
                      marginLeft: 6,
                      textAlign: 'center'
                    }}>
                        ₹{convertNumberToCommasKLC(totalClaimedPrizeAmount)}
                    </Text>
                </View>
                <View style={{
                  width: 50,
                  height: 1,
                  backgroundColor: colors.palette.grey037,
                  alignSelf: 'center',
                  marginVertical: 8
                }} />
                <Text style={{
                  color: colors.palette.white,
                  fontSize: 14,
                  lineHeight: 16.8,
                  textAlign: 'center'
                }}>{totalClaimsCount} <Text style={{
                  color: colors.palette.greyE9E,
                  fontFamily: fonts.medium
                }}>Total Claims Done</Text></Text>
            </View>
            <ScrollView style={{
              marginTop: 60,
            }}>
                <FlatList
                data={milestoneDetails}
                renderItem={renderExpiredTargetMilestone}
                keyExtractor={keyExtractor}
                horizontal
                ItemSeparatorComponent={milestoneSeprator}
                showsHorizontalScrollIndicator={false}
                style={{
                  marginLeft: 16,
                  marginRight: 2,
                }} />
                <View style={{
                  width: '100%',
                  height: 60,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: colors.palette.blue0719,
                  marginTop: 16
                }}>
                    <Text style={{
                      fontSize: 16,
                      lineHeight: 20,
                      fontFamily: fonts.medium,
                      color: colors.palette.white
                    }}>
                        COIN DETAILS
                    </Text>
                    <View style={styles.TargetCoinContainer}>
                        <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                        <Text style={styles.TargetText}>
                            Coins Earned: {addCommasToNumber(totalCoinsEarned)}
                        </Text>
                    </View>
                </View>
                {
                  params?.targetId ? 
                    <View style={{
                      margin: 20,
                      zIndex: -1
                    }}>
                        <TargetClaimDetail targetId={params?.targetId.toString()} />
                    </View> : null
                }
            </ScrollView>
            </>)}
        </CustomImageBackground>
  )
})
