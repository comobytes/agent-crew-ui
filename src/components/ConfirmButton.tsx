import { useEffect, useRef, useState } from 'react';
import { Button, type ButtonProps } from './Button.js';
import { VisuallyHidden } from './VisuallyHidden.js';

type ConfirmButtonProps = Omit<ButtonProps, 'onClick'> & {
  /** Label while armed, e.g. "click again to remove". */
  armedLabel: string;
  onConfirm: () => void | Promise<void>;
  /** Milliseconds before it disarms itself. */
  ms?: number;
};

/** Two-step button: the first click arms it, a second one within `ms` confirms. */
export const ConfirmButton = ({ armedLabel, onConfirm, ms = 3000, kind = 'default', children, ...rest }: ConfirmButtonProps) => {
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const handleClick = () => {
    clearTimeout(timer.current);
    if (armed) { setArmed(false); void onConfirm(); return; }
    setArmed(true);
    timer.current = setTimeout(() => setArmed(false), ms);
  };
  return (
    <>
      <Button
        {...rest}
        kind={armed ? 'danger' : kind}
        onClick={handleClick}
      >
        {armed ? armedLabel : children}
      </Button>
      {/* A focused button's new label is not announced by every screen reader. */}
      <VisuallyHidden role="status">{armed ? armedLabel : ''}</VisuallyHidden>
    </>
  );
};
