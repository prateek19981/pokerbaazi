import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={28}
    height={30}
    fill="none"
    {...props}
  >
    <Rect width={26} height={20} x={1} y={9.318} rx={2} />
    <Path d="M1 16.319h26M19 22.819h5M19 25.319h2M4.5 20.006h5M4.5 21.881h5M7.938 20.006c.625 1.354.812 4-3.438 3.75l2.813 2.813M1 13.319h26M13.829 9.147l-1.564-4.69c-.581-1.744-2.794-2.266-4.093-.967-1.3 1.3-.777 3.512.966 4.093l4.69 1.564ZM14.171 9.147l1.564-4.69c.581-1.744 2.794-2.266 4.093-.967 1.3 1.3.777 3.512-.966 4.093l-4.69 1.564Z" />
  </Svg>
)
export default SvgComponent
