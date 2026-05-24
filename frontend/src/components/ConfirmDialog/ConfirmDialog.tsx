import React from 'react';
import { Dialog, DialogType, DialogFooter, PrimaryButton, DefaultButton } from '@fluentui/react';
import type { ConfirmDialogProps } from './ConfirmDialogModels';

const dialogContentProps = (title: string, subText: string) => ({
  type: DialogType.normal,
  title,
  closeButtonAriaLabel: 'Close',
  subText,
});

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ hidden, title, subText, onConfirm, onDismiss }) => {
  return (
    <Dialog
      hidden={hidden}
      onDismiss={onDismiss}
      dialogContentProps={dialogContentProps(title, subText)}
    >
      <DialogFooter>
        <PrimaryButton onClick={onConfirm} text="Confirm" />
        <DefaultButton onClick={onDismiss} text="Cancel" />
      </DialogFooter>
    </Dialog>
  );
};
