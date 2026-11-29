import { Progress } from 'antd';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: ${COLOR.text2};
`;

const Track = styled.div`
  flex: 1;
  max-width: 220px;
  line-height: 0;
`;

type ProgressBarProps = {
  done: number;
  total: number;
  /** What is counted, e.g. "steps". */
  unit: string;
  /** Names the bar for screen readers. */
  label?: string;
};

/** A 3px bar with its count in words. When the length is unknown, use a pulsing `StatusDot`. */
export const ProgressBar = ({ done, total, unit, label = 'Progress' }: ProgressBarProps) => {
  const text = `${done} of ${total} ${unit}`;
  return (
    <Row>
      <Track>
        <Progress
          percent={total > 0 ? Math.round((done / total) * 100) : 0}
          showInfo={false}
          size={{ height: 3 }}
          strokeColor={COLOR.primary}
          aria-label={label}
          aria-valuetext={text}
        />
      </Track>
      <span>{text}</span>
    </Row>
  );
};
