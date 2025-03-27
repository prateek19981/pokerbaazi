import * as React from "react"
import Svg, {
  SvgProps,
  Mask,
  Path,
  G,
  Rect,
  Ellipse,
  Circle,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={40}
    height={40}
    fill="none"
    {...props}
  >
    <Mask
      id="a"
      width={40}
      height={40}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Path fill="#C4C4C4" d="M0 0h40v40H0z" />
    </Mask>
    <G mask="url(#a)">
      <G stroke="#161920" strokeLinejoin="round" strokeWidth={1.25}>
        <Path
          fill="#15683F"
          d="M33.25 6.25v10L3.75 12.5c9.44-1 25.567-5.417 29.5-6.25Z"
        />
        <Path
          fill="#209B5F"
          d="M35.5 8.75v5l-23-1.25c9.2-1 19.167-2.917 23-3.75Z"
        />
      </G>
      <Rect
        width={35}
        height={20}
        x={2.5}
        y={12.5}
        fill="#34EA90"
        stroke="#161920"
        strokeWidth={1.25}
        rx={1.25}
      />
      <Path
        fill="#209B5F"
        fillRule="evenodd"
        d="M7.5 15A2.5 2.5 0 0 1 5 17.5v10A2.5 2.5 0 0 1 7.5 30h25a2.5 2.5 0 0 1 2.5-2.5v-10a2.5 2.5 0 0 1-2.5-2.5h-25Z"
        clipRule="evenodd"
      />
      <Path
        fill="#161920"
        d="M5 17.5v-.625a.625.625 0 0 0-.625.625H5ZM7.5 15v-.625a.625.625 0 0 0-.625.625H7.5ZM5 27.5h-.625c0 .345.28.625.625.625V27.5ZM7.5 30h-.625c0 .345.28.625.625.625V30Zm25 0v.625c.345 0 .625-.28.625-.625H32.5Zm2.5-2.5v.625c.345 0 .625-.28.625-.625H35Zm0-10h.625a.625.625 0 0 0-.625-.625v.625ZM32.5 15h.625a.625.625 0 0 0-.625-.625V15ZM5 18.125c1.726 0 3.125-1.4 3.125-3.125h-1.25c0 1.035-.84 1.875-1.875 1.875v1.25Zm.625 9.375v-10h-1.25v10h1.25Zm2.5 2.5c0-1.726-1.4-3.125-3.125-3.125v1.25c1.036 0 1.875.84 1.875 1.875h1.25Zm24.375-.625h-25v1.25h25v-1.25Zm2.5-2.5A3.125 3.125 0 0 0 31.875 30h1.25c0-1.035.84-1.875 1.875-1.875v-1.25Zm-.625-9.375v10h1.25v-10h-1.25Zm.625-.625A1.875 1.875 0 0 1 33.125 15h-1.25c0 1.726 1.4 3.125 3.125 3.125v-1.25Zm-27.5-1.25h25v-1.25h-25v1.25Z"
      />
      <Ellipse
        cx={20}
        cy={22.398}
        fill="#34EA90"
        stroke="#161920"
        strokeWidth={1.25}
        rx={5}
        ry={6.25}
      />
      <Circle
        cx={10}
        cy={22.5}
        r={1.25}
        fill="#34EA90"
        stroke="#161920"
        strokeWidth={1.25}
      />
      <Circle cx={30} cy={22.5} r={1.25} fill="#34EA90" stroke="#000" />
    </G>
  </Svg>
)
export default SvgComponent
