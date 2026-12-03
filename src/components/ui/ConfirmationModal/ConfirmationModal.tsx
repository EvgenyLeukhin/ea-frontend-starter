import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';

import styles from './ConfirmationModal.module.scss';

type TProps = {
  style?: React.CSSProperties;
  isOpen: boolean;
  title: string;
  confirmButtonTitle?: string;
  description: string;
  handleConfirmModal: () => void;
  handleCloseModal: () => void;
  submitButtonColor?: 'primary' | 'success' | 'warning' | 'error';
};

const ConfirmationModal: React.FC<TProps> = ({
  style,
  isOpen,
  title,
  confirmButtonTitle,
  description,
  handleConfirmModal,
  handleCloseModal,
  submitButtonColor = 'primary',
}) => {
  return (
    <Dialog
      open={isOpen}
      onClose={handleCloseModal}
      slotProps={{ paper: { style } }}
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      className={styles.ConfirmationModal}
    >
      <DialogTitle id='alert-dialog-title'>{title}</DialogTitle>

      <DialogContent>
        <DialogContentText id='alert-dialog-description'>
          {description}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleCloseModal}>Отмена</Button>

        <Button
          autoFocus
          variant='contained'
          color={submitButtonColor}
          onClick={handleConfirmModal}
        >
          {confirmButtonTitle || title}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationModal;
