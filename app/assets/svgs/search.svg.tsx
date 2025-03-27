import * as React from "react"
import Svg, { SvgProps, G, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={21}
    fill="none"
    {...props}
  >
    <G
      stroke="#A6A7A9"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    >
      <Path d="M9.54 16.333A6.667 6.667 0 1 0 9.54 3a6.667 6.667 0 0 0 0 13.333ZM17.874 18l-3.625-3.625" />
    </G>
  </Svg>
)
export default SvgComponent
