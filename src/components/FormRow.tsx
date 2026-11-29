import { useId, type ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';
import { InlineError } from './InlineError.js';

const Row = styled.div`
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 4px 12px;
  align-items: start;
  @media (max-width: 480px) { grid-template-columns: minmax(0, 1fr); }
`;

const Label = styled.label`
  line-height: 32px;
  color: ${COLOR.text2};
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`;

const Hint = styled.div`
  font-size: 11px;
  color: ${COLOR.muted};
`;

/** Spread onto the control, so the label, hint and error belong to it. */
export type FieldProps = {
  id: string;
  'aria-describedby': string | undefined;
  'aria-invalid': true | undefined;
  status: 'error' | undefined;
};

type FormRowProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: (field: FieldProps) => ReactNode;
};

/** A label column, the control, and an optional hint or error underneath. */
export const FormRow = ({ label, hint, error, children }: FormRowProps) => {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <Row>
      <Label htmlFor={id}>{label}</Label>
      <Field>
        {children({
          id,
          'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
          'aria-invalid': error ? true : undefined,
          status: error ? 'error' : undefined,
        })}
        {hint && <Hint id={hintId}>{hint}</Hint>}
        {error && <InlineError id={errorId}>{error}</InlineError>}
      </Field>
    </Row>
  );
};
