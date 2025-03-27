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
      d="M3.557 4.421 5.84 1.09A.814.814 0 0 0 6 .65C6 .4 5.8.247 5.465.247H.534C.2.247 0 .401 0 .65c0 .129.056.282.162.436L2.443 4.42c.147.215.345.333.557.333.213 0 .41-.117.557-.332Z"
    />
  </Svg>
)
export default SvgComponent
