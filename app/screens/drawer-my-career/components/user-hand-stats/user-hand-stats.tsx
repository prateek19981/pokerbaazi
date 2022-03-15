import { CylindricalProgressBar } from '@components'
import { colors, useTheme } from '@theme'
import React from 'react'
import { View, Text } from 'react-native'
import { makeStyles } from './user-hand-stats.styles'


interface UserHandStatsProps {
    data: Array<any>
    orientation?: boolean
}

const betInfo = [
    {
        progress: '70%',
        betType: '3-Bet',
        color: colors.palette.yellowFFD,
    },
    {
        progress: '70%',
        betType: 'Fold to 3-Bet',
        color: colors.palette.blue4F,
    },
    {
        progress: '100%',
        betType: 'Fold to C-Bet',
        color: colors.palette.redE0,
    },
    {
        progress: '100%',
        betType: 'C-Bet',
        color: colors.palette.blue77,
    }
]

export const UserHandStats: React.FunctionComponent<UserHandStatsProps> = (props) => {
    const { orientation, data } = props
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    return (
        <View style={styles.Container}>
            <View style={styles.BetInfoContainer}>
                {data.map((item,index) => {
                    return (
                        <View key = {index} style={styles.BetInfo}>
                            <Text style={styles.Progress}>{item.progress}</Text>
                            <View style={styles.BulletContainer}>
                                <View style={[styles.Bullet, { backgroundColor: item.color }]}></View>
                                <Text style={styles.BetType}>{item.text}</Text>
                            </View>
                        </View>
                    )}
                )}
            </View>
            <View style={[styles.BetProgressContainer, { flexDirection: orientation ? 'column' : 'row' }]}>
                {data.map((item,index) => {
                    const progress = item.progress.split('%')[0]
                    return (
                        <CylindricalProgressBar key = {index} progress={progress} height={132} backgroundColor={item.backgroundColor} showPercentage={true} orientation={orientation}/>
                    )}
                )}
            </View>
        </View>
    )
}