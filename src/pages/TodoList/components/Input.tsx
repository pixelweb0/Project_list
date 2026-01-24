type InputProps = Omit<React.ComponentPropsWithRef<'input'>, 'type'> & {
  type?: 'text';
};

export default function Input(props: InputProps) {
  const {...rest} = props;
  return <input {...rest} />;
}

// Omit<타입, '속성'>
// 해당 타입에서 특정 속성만 제외한 새 타입을 만들 떄 사용.
// 특정 속성을 제외하고 싶을 때는 Exclude<타입, 속성> 사용.
// 아래 코드 예시로 보자면 radio, checkbox 속성을 제외한 새 타입을 만들 떄 사용.

// type HTMLInputType = 'text' | 'password' | 'email' | ... | 'radio' | 'checkbox';
// type InputProps = Omit<React.ComponentPropsWithRef<'input'>, 'type'> & {
//   type?: Exclude<HTMLInputType, 'radio' | 'checkbox'>;
// };