import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Path
      fill="#9B1A26"
      fillRule="evenodd"
      d="M31.999 32H0V0h31.999v32ZM2.306 29.697h27.388V2.306H2.309l-.003 27.39ZM5.332 5.334h21.333v5.333H5.332V5.334Zm0 16h5.332v5.334H5.332v-5.334Zm0-8.017h13.313v5.35H5.332v-5.35Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
