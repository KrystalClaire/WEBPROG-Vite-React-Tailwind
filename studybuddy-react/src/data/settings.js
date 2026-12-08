// Settings accordion content. `type: 'links'` = plain rows, `type: 'radio'` = a choice list.
export const settingsSections = [
  { id: 'account', icon: 'icon-account.png', title: 'Account', subtitle: 'Personal information, email, password', type: 'links', rows: [
    { icon: 'row-person.png', title: 'Personal information', subtitle: 'Name, birthday and more' },
    { icon: 'row-email.png', title: 'Email', subtitle: 'Manage your email address' },
    { icon: 'row-password.png', title: 'Password', subtitle: 'Update your password' },
  ] },
  { id: 'notifications', icon: 'icon-notifications.png', title: 'Notifications', subtitle: 'Manage your alerts and updates', type: 'links', rows: [
    { icon: 'row-bell.png', title: 'Study Reminders', subtitle: 'Get notified about your study schedule' },
    { icon: 'row-message.png', title: 'Messages', subtitle: 'Receive new message notifications' },
    { icon: 'row-calendar.png', title: 'Schedule Reminders', subtitle: 'Be reminded of your upcoming events' },
  ] },
  { id: 'privacy', icon: 'icon-privacy.png', title: 'Privacy & Security', subtitle: 'Manage your data and privacy', type: 'links', rows: [
    { icon: 'row-lock.png', title: 'Change Password', subtitle: 'Update your password' },
    { icon: 'row-shield.png', title: 'Two-Factor Authentication', subtitle: 'Add an extra layer of security' },
    { icon: 'row-eye.png', title: 'Privacy Settings', subtitle: 'Control your data and visibility' },
  ] },
  { id: 'appearance', icon: 'icon-appearance.png', title: 'Appearance', subtitle: 'Light & Dark mode', type: 'radio', name: 'theme', options: [
    { value: 'light', icon: 'row-sun.png', title: 'Light Mode', subtitle: 'Bright and clean' },
    { value: 'dark', icon: 'row-moon.png', title: 'Dark Mode', subtitle: 'Easy on your eyes' },
    { value: 'system', icon: 'row-system.png', title: 'System', subtitle: 'Follow system preference' },
  ] },
  { id: 'language', icon: 'icon-language.png', title: 'Language', subtitle: 'English', type: 'radio', name: 'language', options: [
    { value: 'English', title: 'English', subtitle: 'Default language' },
    { value: 'Filipino', title: 'Filipino', subtitle: 'Tagalog' },
    { value: 'Korean', title: 'Korean', subtitle: 'Hangul' },
  ] },
  { id: 'help', icon: 'icon-help.png', title: 'Help & Support', subtitle: 'FAQs, contact us', type: 'links', rows: [
    { icon: 'row-faq.png', title: 'FAQs', subtitle: 'Find answers to common questions' },
    { icon: 'row-contact.png', title: 'Contact Us', subtitle: 'We’re here to help' },
    { icon: 'row-warning.png', title: 'Report a Problem', subtitle: 'Let us know what’s wrong' },
  ] },
]
