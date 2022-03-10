import { colors, Icon, useTheme } from '@theme'
import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './cylindrical-progress-bar.styles'

interface CylindricalProgressBarProps {
    height?: number
    width?: number
    percentage: string
    orientation?: boolean
    showPercentage?: boolean
    backgroundColor?: string
}

export const CylindricalProgressBar: React.FunctionComponent<CylindricalProgressBarProps> = (props) => {
    const { percentage, width = 26, height = 300, orientation, showPercentage = false, backgroundColor = colors.palette.blue3D } = props

    return (
        <View style = {styles.Wrapper}>
            <View style={[styles.Container, orientation && styles.HorizontalProgress]}>
                {showPercentage && <Text style={[styles.PercentageText, orientation && styles.PercentageTextOrientation]}>
                    {percentage}
                </Text>}
                <View style={[styles.ContentContainer, {width, height}]}>
                    <View style={[styles.ProgressBackgroundTopCircle, {width}]}>
                        <Icon name='ellipse' color={backgroundColor} size={17}/>
                    </View>
                    <View style={[styles.ProgressBackground, { backgroundColor }]}/>
                    <View style={[ styles.ProgressBarContainer, { height: percentage, width }]}>
                        <View style={[styles.ProgressBar, { width, backgroundColor }]}></View>
                        <View style={[styles.ProgressBarCircle]}>
                            <Icon name='ellipse' color={backgroundColor} size={17}/>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}