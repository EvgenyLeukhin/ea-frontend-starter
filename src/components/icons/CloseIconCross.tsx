import React from 'react';
import { IconButton } from '@mui/material';
import CrossIcon from '@mui/icons-material/Close';

type TProps = {
  onClick: () => void;
  className?: string;
};

export const CloseIconCross: React.FC<TProps> = ({ onClick, className }) => {
  return (
    <IconButton onClick={onClick} className={className}>
      <CrossIcon />
    </IconButton>
  );
};
