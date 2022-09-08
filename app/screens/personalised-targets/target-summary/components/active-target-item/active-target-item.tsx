import React from 'react'
import {Text, View} from 'react-native'

import { CustomImageBackground, CustomImage } from '@components'
import { colors, fonts } from '@theme'
import { Device, images } from '@utils'
import {styles} from './active-target-item.styles'
import { ProgressBar } from '../../../components/progress-bar'

type ActiveTargetProps = {
    targetData?: any
}

export const ActiveTargetItem = (props: ActiveTargetProps) => {
    const {targetData} = props
    return(
        <View style={{
            width: Device.screenWidth - 32,
            alignSelf: 'center',
            height: 26 + 83,
            backgroundColor: colors.palette.purple89B,
            borderRadius: 8,
            zIndex: -1,
            marginTop: 40 + 16,
        }}>
            <View style={{
                position: 'absolute',
                bottom: 0,
                zIndex: 1,
                alignSelf: 'center',
                // borderWidth: 1,
            }}>
                <CustomImageBackground resizeMode={'contain'} source={images['active_target_bg']} style={{
                    width: 270,
                    minHeight: 124 + 25,
                }}>
                    <View style={{
                        left: -5,
                        top: 8,
                        position: 'absolute'
                    }}>
                        <CustomImage resizeMode={'contain'} source={images['active_target_tag']} style={{
                            width: 76,
                            height: 22.5
                        }} />
                    </View>
                    <View style={{
                        marginTop: 16,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                        <Text style={{
                            fontSize: 12,
                            lineHeight: 14.4,
                            color: colors.palette.white,
                            textAlign: 'center'
                        }}>
                            EARN & WIN
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={{
                            width: 11,
                            height: 6,
                            transform: [{rotate: '-90deg'}],
                            marginLeft: 4,
                        }} />
                    </View>
                    <View style={{
                        marginTop: 4,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'row',
                    }}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={{
                            width: 36,
                            height: 26
                        }} />
                        <Text style={{
                            fontSize: 20,
                            lineHeight: 24,
                            color: colors.palette.white,
                            fontFamily: fonts.semibold,
                            marginLeft: 6,
                            textAlign: 'center'
                        }}>
                            ₹20,000
                        </Text>
                    </View>
                </CustomImageBackground>
            </View>
            <View style={{
                position: 'absolute',
                bottom: 0,
                zIndex: 2
            }}>
                <CustomImageBackground source={images['active_target_overlay']} style={{
                    width: Device.screenWidth - 32,
                    height: 83,
                }} >
                    <View style={{
                        flexDirection: 'row',
                        bottom: 39,
                        position: 'absolute',
                        width: 267,
                        alignSelf: 'center',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <Text style={{
                            fontSize: 14,
                            fontFamily: fonts.bold,
                            lineHeight: 16.8,
                            color: colors.palette.white,
                        }}>
                            Coins Earned: <Text style={{
                                fontSize: 14,
                                lineHeight: 16
                            }}>500,000</Text>
                        </Text>
                        <Text style={{
                            fontSize: 10,
                            lineHeight: 12,
                            color: colors.palette.blueF4
                        }}>
                            Expiring in <Text style={{
                                fontSize: 12,
                                lineHeight: 16,
                                color: colors.palette.redFFB
                            }}>10 days</Text>
                        </Text>
                    </View>
                    <View style={styles.ProgressContainer}>
                        <ProgressBar progressPercentage={30} />
                        <View style={styles.ProgressContentContainer}>
                            <Text style={styles.EarnText}>
                                40% completed. Earn 
                            </Text>
                            <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                            <Text style={styles.InProgressMoreCoinText}>
                                20,000 more coins to win prize.
                            </Text>
                        </View>
                    </View>
                </CustomImageBackground>
            </View>
        </View>
    )
}