import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={6}
    height={5}
    fill="none"
    {...props}
  >
    <Path
      fill="#000"
      d="M2.442.58.161 3.911A.814.814 0 0 0 0 4.35c0 .25.2.403.534.403h4.932C5.8 4.753 6 4.6 6 4.351a.807.807 0 0 0-.162-.436L3.557.58C3.41.366 3.212.247 2.998.247c-.212 0-.41.118-.557.332Z"
    />
  </Svg>
)
export default SvgComponent
