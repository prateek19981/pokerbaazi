import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  G,
  Defs,
  LinearGradient,
  Stop,
  RadialGradient,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={39}
    height={41}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="m13.788 11.857-.08.008c-5.306.593-4.03 9.398-6.957 12.646C4.316 27.214.905 28.125.393 32.337c-.54 4.437 3.117 9.285 7.61 8.586 3.397-.528 5.638-3.906 8.608-5.715 3.903-2.377 7.737-1.221 11.744.054 4.894 1.558 10.376.35 10.207-6.108-.083-3.204-1.707-6.333-4.392-7.93-1.356-.808-2.95-1.195-4.508-1.05-1.929.18-3.671 1.222-5.663.663-1.845-.518-2.824-2.262-3.728-3.876-1.237-2.208-3.765-5.34-6.486-5.102l.003-.002Z"
    />
    <Path fill="#fff" d="M11.26 7.305h15.422v17.062H11.26z" />
    <Path
      fill="url(#b)"
      d="M30.707 16.363a.79.79 0 0 1 0-.726l1.088-2.136c.606-1.19.126-2.607-1.093-3.228l-2.19-1.114a.824.824 0 0 1-.443-.587L27.64 6.23c-.239-1.304-1.496-2.18-2.862-1.995l-2.454.333a.878.878 0 0 1-.719-.224l-1.78-1.654a2.61 2.61 0 0 0-3.538 0l-1.781 1.654a.879.879 0 0 1-.719.224l-2.454-.333c-1.366-.186-2.623.69-2.861 1.995l-.428 2.342a.824.824 0 0 1-.445.587l-2.189 1.114c-1.218.62-1.699 2.039-1.093 3.228l1.089 2.136a.79.79 0 0 1 0 .726l-1.089 2.136c-.606 1.19-.126 2.607 1.093 3.228l2.19 1.114c.236.12.398.335.444.587l.428 2.342c.217 1.188 1.278 2.02 2.497 2.02.12 0 .242-.008.364-.025l2.454-.333a.878.878 0 0 1 .72.224l1.78 1.654c.496.46 1.132.69 1.769.69.636 0 1.272-.23 1.768-.69l1.781-1.654a.88.88 0 0 1 .72-.224l2.453.333c1.366.186 2.623-.69 2.861-1.995l.429-2.342a.824.824 0 0 1 .444-.587l2.189-1.114c1.219-.62 1.699-2.038 1.093-3.228l-1.088-2.136ZM14.69 8.733c1.701 0 3.085 1.328 3.085 2.96 0 1.633-1.384 2.961-3.085 2.961-1.702 0-3.086-1.328-3.086-2.96 0-1.633 1.384-2.961 3.086-2.961ZM13.098 21.9a.857.857 0 0 1-.595.237.857.857 0 0 1-.595-.237.785.785 0 0 1 0-1.142L23.015 10.1a.867.867 0 0 1 1.19 0 .785.785 0 0 1 0 1.142L13.098 21.9Zm8.325 1.367c-1.702 0-3.086-1.328-3.086-2.96 0-1.633 1.384-2.961 3.086-2.961 1.701 0 3.085 1.328 3.085 2.96 0 1.633-1.384 2.961-3.085 2.961Z"
    />
    <Path
      fill="url(#c)"
      d="M21.196 18.334a2.044 2.044 0 0 0-2.042 2.041c0 1.126.916 2.042 2.042 2.042a2.044 2.044 0 0 0 2.042-2.042 2.044 2.044 0 0 0-2.042-2.041Z"
    />
    <Path
      fill="url(#d)"
      d="M14.78 9.584a2.044 2.044 0 0 0-2.042 2.041c0 1.126.916 2.042 2.042 2.042a2.044 2.044 0 0 0 2.042-2.042 2.044 2.044 0 0 0-2.042-2.041Z"
    />
    <Path
      fill="url(#e)"
      d="M25.558 4.017c-.761-.118-.852-.214-.965-1.013-.113.799-.205.895-.966 1.013.761.119.853.215.966 1.014.113-.8.204-.895.965-1.014Z"
    />
    <Path
      fill="#F96500"
      d="M15.222 1.983c-.761-.119-.852-.214-.965-1.013-.113.799-.205.894-.966 1.013.761.119.853.215.966 1.014.113-.8.204-.895.965-1.014Z"
    />
    <Path
      fill="#FC9B00"
      d="M28.677 4.441c-.76-.119-.852-.214-.965-1.013-.113.799-.205.894-.966 1.013.761.119.853.215.966 1.014.113-.8.204-.895.965-1.014Z"
    />
    <Path
      fill="url(#f)"
      d="M12.695 3.602c-.525-.081-.588-.148-.667-.7-.078.551-.14.618-.667.7.525.082.588.148.667.7.078-.55.141-.617.667-.7Z"
    />
    <Path
      fill="#F96500"
      d="M7.558 8.933c-.524-.081-.588-.148-.666-.7-.078.551-.142.618-.667.7.524.082.588.148.667.7.077-.55.14-.617.666-.7ZM26.92 6.343c-.584-.092-.655-.166-.742-.78-.087.614-.158.688-.742.78.584.091.655.165.742.78.087-.615.158-.689.743-.78Z"
    />
    <Path
      fill="url(#g)"
      d="M18.683.716c-.538-.084-.602-.152-.682-.716-.08.565-.145.632-.683.716.539.084.603.153.683.716.08-.564.145-.632.682-.716Z"
    />
    <Path
      fill="url(#h)"
      d="M5.95 9.677c-.687-.107-.77-.194-.873-.915-.101.72-.184.807-.872.915.687.107.77.194.872.916.102-.721.185-.808.873-.916Z"
    />
    <G
      style={{
        mixBlendMode: "screen",
      }}
    >
      <Path
        fill="url(#i)"
        d="M29.44 12.928c2.886-2.182 5.042-4.217 4.817-4.545-.225-.329-2.747 1.173-5.633 3.356-2.886 2.181-5.042 4.217-4.817 4.544.225.329 2.748-1.173 5.633-3.356Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
      <Path
        fill="url(#j)"
        d="M28.465 12.76c2.079 3.029 4.019 5.292 4.33 5.056.314-.237-1.117-2.884-3.197-5.912-2.078-3.028-4.018-5.291-4.33-5.055-.314.236 1.118 2.883 3.197 5.912Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
    </G>
    <G
      style={{
        mixBlendMode: "screen",
      }}
    >
      <Path
        fill="url(#k)"
        d="M9.673 6.811c2.885-2.181 5.042-4.217 4.817-4.544-.225-.329-2.748 1.173-5.634 3.356-2.885 2.181-5.042 4.216-4.816 4.544.225.329 2.747-1.173 5.633-3.356Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
      <Path
        fill="url(#l)"
        d="M8.698 6.645c2.079 3.029 4.018 5.292 4.33 5.055.313-.236-1.118-2.883-3.198-5.911C7.752 2.76 5.812.498 5.5.734 5.187.97 6.618 3.617 8.698 6.645Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
    </G>
    <Defs>
      <LinearGradient
        id="a"
        x1={19.453}
        x2={19.453}
        y1={11.846}
        y2={40.991}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFE651" />
        <Stop offset={1} stopColor="#fff" stopOpacity={0} />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={3.161}
        x2={36.944}
        y1={1.417}
        y2={21.267}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFF166" />
        <Stop offset={0.552} stopColor="#FF9601" />
        <Stop offset={1} stopColor="#FFC006" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={19.024}
        x2={23.95}
        y1={18.248}
        y2={21.143}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFF166" />
        <Stop offset={0.552} stopColor="#FF9601" />
        <Stop offset={1} stopColor="#FFC006" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={12.608}
        x2={17.534}
        y1={9.498}
        y2={12.393}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFF166" />
        <Stop offset={0.552} stopColor="#FF9601" />
        <Stop offset={1} stopColor="#FFC006" />
      </LinearGradient>
      <LinearGradient
        id="e"
        x1={24.959}
        x2={24.307}
        y1={2.717}
        y2={4.817}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <LinearGradient
        id="f"
        x1={11.362}
        x2={12.695}
        y1={3.602}
        y2={3.602}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <LinearGradient
        id="g"
        x1={18.26}
        x2={17.799}
        y1={-0.202}
        y2={1.282}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <LinearGradient
        id="h"
        x1={5.409}
        x2={4.82}
        y1={8.503}
        y2={10.399}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <RadialGradient
        id="i"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="matrix(.41326 .60353 -5.3973 3.69572 29.313 12.741)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
      <RadialGradient
        id="j"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="matrix(-.57511 .43368 -3.99944 -5.30377 29.51 11.97)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
      <RadialGradient
        id="k"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="matrix(.41326 .60353 -5.3973 3.69572 9.403 6.417)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
      <RadialGradient
        id="l"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="matrix(-.57511 .43368 -3.99944 -5.30377 9.618 5.95)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
