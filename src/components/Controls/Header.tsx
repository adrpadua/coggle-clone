import React from 'react';
import {
  Body1Strong,
  Button,
  Card,
  Caption1,
  Switch,
  tokens,
  Tooltip
} from '@fluentui/react-components';
import {
  AddCircle24Regular,
  ArrowClockwise24Regular,
  Delete24Regular,
  Edit24Regular
} from '@fluentui/react-icons';

import type { ThemeMode } from '../../theme';

interface HeaderProps {
  selectedNodeLabel?: string;
  hasSelection: boolean;
  canDeleteSelection: boolean;
  themeMode: ThemeMode;
  onAddNode: () => void;
  onEditNode: () => void;
  onDeleteNode: () => void;
  onResetView: () => void;
  onThemeChange: (mode: ThemeMode) => void;
}

const Header: React.FC<HeaderProps> = ({
  selectedNodeLabel,
  hasSelection,
  canDeleteSelection,
  themeMode,
  onAddNode,
  onEditNode,
  onDeleteNode,
  onResetView,
  onThemeChange
}) => (
  <header className="pointer-events-none absolute top-4 right-4 z-10 flex justify-end">
    <Card
      appearance="filled"
      className="pointer-events-auto w-full max-w-[520px] shadow-xl backdrop-blur"
      style={{
        backgroundColor: tokens.colorNeutralBackground1,
        borderRadius: tokens.borderRadiusLarge,
        padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalXXL}`
      }}
    >
      <div
        className="flex flex-col md:flex-row md:items-center md:justify-between"
        style={{ gap: tokens.spacingVerticalL }}
      >
        <div
          className="flex flex-col"
          style={{ gap: tokens.spacingVerticalS }}
        >
          <Body1Strong>Mind Map Workspace</Body1Strong>
          <Caption1 style={{ color: tokens.colorNeutralForeground3 }}>
            Use Fluent UI patterns to organise ideas at the speed of thought.
          </Caption1>
          <Caption1 style={{ color: tokens.colorNeutralForeground3 }}>
            Click &amp; drag to pan • Scroll to zoom • Space resets the view
          </Caption1>
        </div>

        <div
          className="flex flex-wrap items-center"
          style={{ gap: tokens.spacingHorizontalS }}
        >
          <Tooltip relationship="label" content="Add a child node (Tab)">
            <Button appearance="primary" icon={<AddCircle24Regular />} onClick={onAddNode}>
              Add Node
            </Button>
          </Tooltip>
          <Tooltip relationship="label" content="Rename the selected node (Enter)">
            <Button
              appearance="secondary"
              icon={<Edit24Regular />}
              onClick={onEditNode}
              disabled={!hasSelection}
            >
              Edit
            </Button>
          </Tooltip>
          <Tooltip relationship="label" content="Remove the selected branch (Delete)">
            <Button
              appearance="secondary"
              icon={<Delete24Regular />}
              onClick={onDeleteNode}
              disabled={!canDeleteSelection}
            >
              Delete
            </Button>
          </Tooltip>
          <Tooltip relationship="label" content="Recentre view (Space)">
            <Button
              appearance="transparent"
              icon={<ArrowClockwise24Regular />}
              onClick={onResetView}
            >
              Reset
            </Button>
          </Tooltip>

          <Switch
            checked={themeMode === 'dark'}
            onChange={(_, data) => onThemeChange(data.checked ? 'dark' : 'light')}
            label="Dark mode"
          />
        </div>
      </div>

      <div
        className="flex items-center text-sm"
        style={{
          marginTop: tokens.spacingVerticalM,
          gap: tokens.spacingHorizontalS,
          color: tokens.colorNeutralForeground3
        }}
      >
        <span className="font-medium">Selection:</span>
        <span>{hasSelection ? selectedNodeLabel ?? 'Untitled node' : 'None'}</span>
      </div>
    </Card>
  </header>
);

export default Header;
