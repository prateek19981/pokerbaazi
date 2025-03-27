import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={6}
    height={6}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M3.557 4.866 5.84 1.533A.814.814 0 0 0 6 1.095c0-.25-.2-.403-.535-.403H.535C.2.692 0 .846 0 1.094c0 .13.056.282.162.436l2.281 3.334c.147.215.345.334.558.334.212 0 .41-.118.556-.332Z"
    />
  </Svg>
)
export default SvgComponent
