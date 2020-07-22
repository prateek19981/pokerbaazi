import React, { memo } from "react"
import { View } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../services-screen.styles'
import LottieView from 'lottie-react-native'

const source = require("../assets/lottie-files/LineAnimation.json")

export interface LottieServiceProps {
}

export const LottieService: React.FunctionComponent<LottieServiceProps> = memo(() => {
   
  return (
    <Box title={'Lottie'}>
        <View style={styles.LottieWrapper}>
            <LottieView
                source={source}
                autoPlay
                loop
            />
        </View>
    
    </Box>
  )
})
