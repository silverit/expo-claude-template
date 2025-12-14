export interface IColors {
  // Brand colors
  primary: string;
  secondary: string;

  // Base colors
  black: string;
  black01: string;
  black05: string;
  black07: string;
  white: string;

  // Gray scale
  gray: string;
  gray01: string;
  gray02: string;
  gray05: string;

  // Status colors
  done: string;
  success: string;
  processing: string;
  warning: string;
  cancel: string;
  error: string;

  // Feedback colors (for ratings, reviews)
  excellent: string;
  good: string;
  bad: string;
  terrible: string;

  // Interactive colors
  activeColor: string;
  link: string;
  avatar: string;

  // Notification
  noti: string;

  // Utility
  transparent: string;

  [key: string]: any;
}

export const colors = {
  // ============================================
  // BRAND COLORS
  // Customize these for your app branding
  // ============================================
  primary: "#007AFF",      // iOS blue - change to your brand color
  secondary: "#5856D6",    // iOS purple - change to your secondary color

  // ============================================
  // BASE COLORS
  // ============================================
  black: "#000000",
  black01: "#3d3736",
  black05: "#9e9b9a",
  black07: "#787473",
  white: "#ffffff",

  // ============================================
  // GRAY SCALE
  // ============================================
  gray: "#a8a8a8",
  gray01: "#F9F9F9",       // Lightest gray (backgrounds)
  gray02: "#EEEEEE",       // Light gray
  gray05: "#d3d3d3",       // Medium gray

  // ============================================
  // STATUS COLORS
  // ============================================
  done: "#5dbe7c",         // Success green
  success: "#5dbe7c",      // Alias for done
  processing: "#ffc95d",   // Warning yellow/orange
  warning: "#ffb31b",      // Warning state
  cancel: "#3d3736",       // Cancelled/disabled state
  error: "#ff4c4c",        // Error red

  // ============================================
  // FEEDBACK COLORS
  // For ratings, reviews, quality indicators
  // ============================================
  excellent: "#5dbe7c",    // Green - excellent rating
  good: "#aacb1f",         // Light green - good rating
  bad: "#ffb31b",          // Orange - bad rating
  terrible: "#ff5800",     // Red - terrible rating

  // ============================================
  // INTERACTIVE COLORS
  // ============================================
  activeColor: "#1ccfce",  // Active/selected state
  link: "#14bef4",         // Hyperlinks, clickable text
  avatar: "#0A569C",       // Avatar background

  // ============================================
  // NOTIFICATION
  // ============================================
  noti: "#ff4c4c",         // Notification badge color

  // ============================================
  // UTILITY
  // ============================================
  transparent: "transparent",
};
export default colors;
