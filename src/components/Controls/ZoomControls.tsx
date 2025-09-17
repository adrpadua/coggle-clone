import React from 'react';
import { Button, Card, tokens, Tooltip } from '@fluentui/react-components';
import { ArrowClockwiseRegular, ZoomInRegular, ZoomOutRegular } from '@fluentui/react-icons';

import type { ViewBox } from '../../types/mindmap.types';

interface ZoomControlsProps {
  viewBox: ViewBox;
  setViewBox: React.Dispatch<React.SetStateAction<ViewBox>>;
  onReset: () => void;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({ viewBox, setViewBox, onReset }) => (
  <div className="absolute bottom-6 right-6 z-10">
    <Card
      appearance="filled"
      className="flex flex-col shadow-lg"
      style={{
        borderRadius: tokens.borderRadiusMedium,
        padding: tokens.spacingVerticalS,
        gap: tokens.spacingVerticalXS
      }}
    >
      <Tooltip relationship="label" content="Zoom in">
        <Button
          appearance="secondary"
          icon={<ZoomInRegular />}
          onClick={() =>
            setViewBox(prev => ({
              ...prev,
              width: prev.width * 0.9,
              height: prev.height * 0.9
            }))
          }
        />
      </Tooltip>
      <Tooltip relationship="label" content="Reset view">
        <Button appearance="transparent" icon={<ArrowClockwiseRegular />} onClick={onReset} />
      </Tooltip>
      <Tooltip relationship="label" content="Zoom out">
        <Button
          appearance="secondary"
          icon={<ZoomOutRegular />}
          onClick={() =>
            setViewBox(prev => ({
              ...prev,
              width: prev.width * 1.1,
              height: prev.height * 1.1
            }))
          }
        />
      </Tooltip>
    </Card>
  </div>
);

export default ZoomControls;
