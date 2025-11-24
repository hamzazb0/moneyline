# Dark Mode Color Updates

Replace these values across PnLCalendar, ReferralDashboard, NotificationsScreen, and SettingsScreen:

## Background Colors
- `background: isDark ? '#000000'` → `background: isDark ? '#1C1C1E'`
- `background: isDark ? 'rgba(0, 0, 0, 0.8)'` → `background: isDark ? 'rgba(28, 28, 30, 0.95)'`

## Text Colors
- `color: isDark ? '#FFFFFF' : '#000000'` → `color: isDark ? '#F5F5F7' : '#000000'`
- `color: isDark ? '#8E8E93'` → `color: isDark ? '#98989D'`

## Card/Component Backgrounds
- `background: isDark ? 'rgba(255, 255, 255, 0.03)'` → `background: isDark ? '#2C2C2E'`
- `border: isDark ? 'rgba(255, 255, 255, 0.06)'` → `border: isDark ? 'rgba(255, 255, 255, 0.1)'`
- `background: isDark ? 'rgba(255, 255, 255, 0.05)'` → `background: isDark ? 'rgba(255, 255, 255, 0.1)'`

## Modal/Sheet Backgrounds
- `background: isDark ? '#1C1C1E'` (for modals/sheets - slightly lighter than main bg)
