export interface ConfirmDialogProps {
  hidden: boolean;
  title: string;
  subText: string;
  onConfirm: () => void;
  onDismiss: () => void;
}
