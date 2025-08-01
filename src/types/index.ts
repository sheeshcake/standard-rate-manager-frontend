import React from 'react';
import { Theme } from '@mui/material/styles';

// ==============================|| COMMON TYPES ||============================== //

export interface ChildrenProps {
  children: React.ReactNode;
}

// ==============================|| THEME TYPES ||============================== //

export interface CustomPaletteColor {
  lighter: string;
  light: string;
  main: string;
  dark: string;
  darker: string;
  contrastText: string;
  '50': string;
  '100': string;
  '200': string;
  '300': string;
  '400': string;
  '500': string;
  '600': string;
  '700': string;
  '800': string;
  '900': string;
  A100?: string;
  A200?: string;
  A400?: string;
  A700?: string;
}

export interface CustomShadows {
  primary: string;
  secondary: string;
  error: string;
  warning: string;
  info: string;
  success: string;
  primaryButton: string;
  secondaryButton: string;
  errorButton: string;
  warningButton: string;
  infoButton: string;
  successButton: string;
  z1: string;
}

export interface CustomTheme extends Theme {
  customShadows: CustomShadows;
  palette: Theme['palette'] & {
    primary: CustomPaletteColor;
    secondary: CustomPaletteColor;
    error: CustomPaletteColor;
    warning: CustomPaletteColor;
    info: CustomPaletteColor;
    success: CustomPaletteColor;
  };
}

// ==============================|| COMPONENT PROPS ||============================== //

export interface MainCardProps {
  border?: boolean;
  boxShadow?: any;
  children: React.ReactNode;
  subheader?: React.ReactNode;
  content?: boolean;
  contentSX?: object;
  darkTitle?: boolean;
  divider?: boolean;
  elevation?: number;
  secondary?: React.ReactNode;
  shadow?: string;
  sx?: object;
  title?: React.ReactNode;
  codeHighlight?: boolean;
  [key: string]: any;
}

export interface IconButtonProps {
  children: React.ReactNode;
  variant?: 'text' | 'outlined' | 'contained';
  shape?: 'square' | 'rounded';
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  ref?: React.Ref<any>;
  [key: string]: any;
}

export interface AvatarProps {
  children: React.ReactNode;
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  type?: 'filled' | 'outlined' | 'combined';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  [key: string]: any;
}

// ==============================|| MENU TYPES ||============================== //

export interface MenuItem {
  id: string;
  title: string;
  type: 'item' | 'group' | 'collapse';
  url?: string;
  icon?: React.ComponentType<any>;
  breadcrumbs?: boolean;
  children?: MenuItem[];
}

// ==============================|| FORM TYPES ||============================== //

export interface LoginFormValues {
  email: string;
  password: string;
  submit: null;
}

export interface RegisterFormValues {
  firstname: string;
  lastname: string;
  email: string;
  company: string;
  password: string;
  submit: null;
}

// ==============================|| CHART TYPES ||============================== //

export interface ChartData {
  categories: string[];
  series: {
    name: string;
    data: number[];
    color: string;
  }[];
}

// ==============================|| TABLE TYPES ||============================== //

export interface TableHeadCell {
  disablePadding: boolean;
  id: string;
  label: string;
  numeric: boolean;
  align?: 'left' | 'center' | 'right' | 'inherit' | 'justify';
}

export interface OrderData {
  tracking_no: number;
  name: string;
  fat: number;
  carbs: number;
  protein: number;
}

export type Order = 'asc' | 'desc';
