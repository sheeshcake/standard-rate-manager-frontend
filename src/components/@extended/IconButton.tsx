import React, { forwardRef } from 'react';

// material-ui
import MuiIconButton from '@mui/material/IconButton';
import { alpha, styled } from '@mui/material/styles';

// project imports
import getColors from 'utils/getColors';
import getShadow from 'utils/getShadow';
import { CustomTheme } from 'types';

interface ColorStyleProps {
  variant: 'text' | 'outlined' | 'contained' | 'light' | 'shadow' | 'dashed';
  theme: CustomTheme;
  color: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
}

interface IconButtonProps {
  variant?: 'text' | 'outlined' | 'contained' | 'light' | 'shadow' | 'dashed';
  shape?: 'square' | 'rounded';
  children: React.ReactNode;
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  [key: string]: any;
}

function getColorStyle({ variant, theme, color }: ColorStyleProps) {
  const colors = getColors(theme, color) as any; // Temporary cast to handle MUI palette extensions
  const { lighter, light, dark, main, contrastText } = colors;

  const buttonShadow = `${color}Button` as any; // Temporary cast for shadow type
  const shadows = getShadow(theme, buttonShadow);

  const commonShadow = {
    '&::after': {
      boxShadow: `0 0 6px 6px ${alpha(main, 0.9)}`
    },
    '&:active::after': {
      boxShadow: `0 0 0 0 ${alpha(main, 0.9)}`
    },
    '&:focus-visible': {
      outline: `2px solid ${dark}`,
      outlineOffset: 2
    }
  };

  switch (variant) {
    case 'contained':
      return {
        color: contrastText,
        background: main,
        '&:hover': {
          background: dark
        },
        ...commonShadow
      };
    case 'light':
      return {
        color: main,
        background: lighter,
        '&:hover': {
          background: alpha(light, 0.5)
        },
        ...commonShadow
      };
    case 'shadow':
      return {
        boxShadow: shadows,
        color: contrastText,
        background: main,
        '&:hover': {
          boxShadow: 'none',
          background: dark
        },
        ...commonShadow
      };
    case 'outlined':
      return {
        '&:hover': {
          background: 'transparent',
          color: dark,
          borderColor: dark
        },
        ...commonShadow
      };
    case 'dashed':
      return {
        background: lighter,
        '&:hover': {
          color: dark,
          borderColor: dark
        },
        ...commonShadow
      };
    case 'text':
    default:
      return {
        '&:hover': {
          color: dark,
          background: color === 'secondary' ? alpha(light, 0.1) : lighter
        },
        ...commonShadow
      };
  }
}

const IconButtonStyle = styled(MuiIconButton, { 
  shouldForwardProp: (prop) => prop !== 'variant' && prop !== 'shape' 
})<{ variant?: string; shape?: string; color?: string }>(
  ({ theme, color = 'primary', variant = 'text' }) => ({
    position: 'relative',
    '::after': {
      content: '""',
      display: 'block',
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      borderRadius: 4,
      opacity: 0,
      transition: 'all 0.5s'
    },

    ':active::after': {
      position: 'absolute',
      borderRadius: 4,
      left: 0,
      top: 0,
      opacity: 1,
      transition: '0s'
    },

    ...getColorStyle({ 
      variant: variant as any, 
      theme: theme as any, 
      color: color as any 
    }),

    variants: [
      {
        props: { shape: 'rounded' },
        style: {
          borderRadius: '50%',
          '::after': { borderRadius: '50%' },
          ':active::after': { borderRadius: '50%' }
        }
      },
      {
        props: { variant: 'outlined' },
        style: {
          border: '1px solid',
          borderColor: 'inherit'
        }
      },
      {
        props: { variant: 'dashed' },
        style: {
          border: '1px dashed',
          borderColor: 'inherit'
        }
      },
      {
        props: (props: any) => props.variant !== 'text',
        style: {
          '&.Mui-disabled': {
            background: (theme as any).palette.grey[200],
            '&:hover': {
              background: (theme as any).palette.grey[200],
              color: (theme as any).palette.grey[300],
              borderColor: 'inherit'
            }
          }
        }
      }
    ]
  })
);

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant = 'text', shape = 'square', children, color = 'primary', ...others }, ref) => {
    return (
      <IconButtonStyle 
        ref={ref} 
        disableRipple 
        variant={variant} 
        shape={shape} 
        color={color as any} 
        {...others}
      >
        {children}
      </IconButtonStyle>
    );
  }
);

IconButton.displayName = 'IconButton';

export default IconButton;
