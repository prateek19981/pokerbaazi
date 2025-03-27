import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={31}
    fill="none"
    {...props}
  >
    <Path
      fill="#FBBC09"
      d="M24.116 0H32v30.686h-7.884v-7.575c-6.957 2.55-13.372 2.783-19.401-3.092C2.242 17.391.85 13.836 1.469 7.652 1.546 6.725 1.082 2.86 0 .464h7.034c3.246 5.256-1.005 11.44 4.02 15.768 6.801 4.483 12.83-.85 13.062-5.72V0Zm-7.884 3.246c3.71 0 6.802 3.015 6.802 6.802 0 3.71-3.015 6.802-6.802 6.802-3.71 0-6.802-3.014-6.802-6.802.077-3.71 3.092-6.802 6.802-6.802Z"
    />
  </Svg>
)
export default SvgComponent
