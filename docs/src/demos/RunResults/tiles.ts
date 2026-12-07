// Demo ladder for the RunResults page, simplest → most complex. The order
// here is the order on the page. Each `name` maps to vue/<name>.vue and
// react/<name>.tsx.
export default [
  { name: 'Default', title: 'Default' },
  { name: 'Expanded', title: 'Expanded (zeros shown)' },
  { name: 'Flaky', title: 'With flaky' },
  { name: 'SelfHealed', title: 'With self-healed' },
  { name: 'Links', title: 'Linked stats' },
  { name: 'RunStatus', title: 'Run-status pill' },
  { name: 'DarkTheme', title: 'Dark theme' },
  { name: 'CustomBackground', title: 'Custom pill background' },
]
