import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <Path
      fill="#16A265"
      d="M9 0c4.967 0 9 4.033 9 9s-4.033 9-9 9-9-4.033-9-9 4.033-9 9-9Z"
      opacity={0.4}
    />
    <Path
      fill="#16A265"
      d="M9 1.8c3.974 0 7.2 3.226 7.2 7.2s-3.226 7.2-7.2 7.2A7.204 7.204 0 0 1 1.8 9c0-3.974 3.226-7.2 7.2-7.2Z"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m6.676 9.099 1.515 1.515 3.3-3.3"
    />
  </Svg>
)
export default SvgComponent
