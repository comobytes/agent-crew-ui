import { forwardRef, useImperativeHandle, useRef } from 'react';
import { CloseOutlined, SearchOutlined } from '@ant-design/icons';
import { Input, type InputProps, type InputRef } from 'antd';
import { IconButton } from './IconButton.js';
import { Kbd } from './Kbd.js';

type SearchInputProps = Omit<InputProps, 'allowClear' | 'prefix' | 'suffix' | 'value' | 'onChange'> & {
  value: string;
  onValue: (value: string) => void;
  /** Key that focuses the box, shown while it is empty. */
  hint?: string;
};

/** Icon on the left; on the right the key hint, or a clear button once there is text. The placeholder names it unless `aria-label` is given. */
export const SearchInput = forwardRef<InputRef, SearchInputProps>(({ value, onValue, hint, ...rest }, ref) => {
  const input = useRef<InputRef>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const clear = () => { onValue(''); input.current?.focus(); };
  return (
    <Input
      aria-label={rest.placeholder ?? 'Search'}
      {...rest}
      ref={input}
      value={value}
      onChange={(e) => onValue(e.target.value)}
      prefix={<SearchOutlined aria-hidden="true" />}
      suffix={value ? (
        <IconButton
          size={24}
          kind="text"
          label="Clear search"
          icon={<CloseOutlined />}
          onClick={clear}
        />
      ) : hint && <Kbd>{hint}</Kbd>}
    />
  );
});
SearchInput.displayName = 'SearchInput';
