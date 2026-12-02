import { hexToRgba } from 'theme/hexToRgba';

// Colors a user can pick for a cluster in the side menu. Same in both modes.
const clusterColors = {
  transparent: 'transparent',
  gray: '#E3E6E8',
  red: '#E63B19',
  orange: '#FF9D00',
  lettuce: '#9DD926',
  green: '#33CC33',
  turquoise: '#40BF95',
  blue: '#1A5DE5',
  violet: '#6633CC',
  pink: '#D926D9',
};

const clusterMenuColors = {
  transparent: 'transparent',
  gray: hexToRgba('#808080', 0.1),
  red: hexToRgba('#BF4040', 0.1),
  orange: hexToRgba('#BF8340', 0.1),
  lettuce: hexToRgba('#93BF40', 0.1),
  green: hexToRgba('#40BF40', 0.1),
  turquoise: hexToRgba('#40BF95', 0.1),
  blue: hexToRgba('#406ABF', 0.1),
  violet: hexToRgba('#6A40BF', 0.1),
  pink: hexToRgba('#BF40BF', 0.1),
};

// Semantic palette ("Soft Stone + Teal"). Every component color below comes from one of these.
// Warm stone grays, low glare. Teal (accent) marks where you are: active tab, selection, focus, links.
const lightPalette = {
  scheme: 'light',
  bg: '#FCFCFB', // page
  side: '#F6F5F3', // side menu
  sunk: '#F1F0EE', // code, read-only fields, quiet panels
  raised: '#FFFFFF', // dropdowns, modals, cards
  hover: '#F6F5F3', // table row hover
  press: '#EFEDEA', // control hover
  active: '#E6E4E1', // control pressed
  line: '#E6E4E1',
  line2: '#EFEDEA', // row dividers
  lineStrong: '#D3D0CB', // control hover border
  text: '#1C1A18',
  text2: '#302D2A',
  muted: '#5A5550',
  faint: '#6A645E',
  disabled: '#A39E98',
  primary: '#2B2825',
  primaryText: '#FFFFFF',
  primaryHover: '#3D3935',
  primaryActive: '#524D48',
  primaryDisabled: '#E6E4E1',
  accent: '#0F766E', // active tab line
  selection: '#EDF7F5',
  selectionLine: '#BDE2DB',
  link: '#0E6E66',
  linkHover: '#0A5A53',
  focus: '#0F857B',
  chip: '#EFEDEA',
  chipText: '#3D3935',
  chipHover: '#E6E4E1',
  ok: '#1A7F45',
  okBg: '#EAF6EF',
  okDot: '#22A05A',
  warn: '#8A5404',
  warnBg: '#FBF1D9',
  warnDot: '#D99A1E',
  danger: '#B83232',
  dangerBg: '#FCEDEC',
  dangerSolid: '#B83232',
  dangerSolidHover: '#9C2828',
  dangerSolidActive: '#842121',
  dangerSolidDisabled: '#EEB9B6',
  orange: '#B04E0E',
  jsonKey: '#0E6E66',
  jsonString: '#4D7A12',
  jsonNumber: '#B04E0E',
  jsonPunct: '#6A645E',
  switchOff: '#C4C0BA',
  switchOffHover: '#ABA69F',
  switchKnob: '#FFFFFF',
  tooltip: '#2B2825',
  tooltipText: '#FFFFFF',
  overlay: 'rgba(28, 26, 24, 0.32)',
  shadow: 'rgba(28, 26, 24, 0.08)',
};

type Palette = typeof lightPalette;

const darkPalette: Palette = {
  scheme: 'dark',
  bg: '#181614',
  side: '#141211',
  sunk: '#221F1C',
  raised: '#1E1B19',
  hover: '#1C1A18',
  press: '#24211E',
  active: '#2F2B28',
  line: '#2F2B28',
  line2: '#25221F',
  lineStrong: '#423D39',
  text: '#ECE9E6',
  text2: '#D3CEC9',
  muted: '#A8A19B',
  faint: '#958E88',
  disabled: '#615B56',
  primary: '#ECE9E6',
  primaryText: '#181614',
  primaryHover: '#FFFFFF',
  primaryActive: '#D3CEC9',
  primaryDisabled: '#2F2B28',
  accent: '#4FD1C1',
  selection: '#15272A',
  selectionLine: '#24504E',
  link: '#5FD8C8',
  linkHover: '#8BE6DA',
  focus: '#4FD1C1',
  chip: '#2A2623',
  chipText: '#D3CEC9',
  chipHover: '#35302C',
  ok: '#5AD39C',
  okBg: '#14291F',
  okDot: '#5AD39C',
  warn: '#E8B65A',
  warnBg: '#2E2511',
  warnDot: '#E8B65A',
  danger: '#F07A7A',
  dangerBg: '#301B1A',
  dangerSolid: '#D93036',
  dangerSolidHover: '#E5484D',
  dangerSolidActive: '#B8262B',
  dangerSolidDisabled: '#4A1C1E',
  orange: '#F0A66A',
  jsonKey: '#6FDCCD',
  jsonString: '#A8D86A',
  jsonNumber: '#F0A66A',
  jsonPunct: '#958E88',
  switchOff: '#3D3935',
  switchOffHover: '#4D4844',
  switchKnob: '#181614',
  tooltip: '#ECE9E6',
  tooltipText: '#181614',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: 'rgba(0, 0, 0, 0.5)',
};

const fonts = {
  sans: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
};

const controlHeight = { S: '24px', M: '30px', L: '36px' };

const radius = {
  control: '6px',
  chip: '6px',
  card: '8px',
};

const buildTheme = (p: Palette) => ({
  colorScheme: p.scheme,
  fonts,
  radius,
  controlHeight,
  defaultIconColor: p.faint,
  auth_page: {
    backgroundColor: p.bg,
    fontFamily: fonts.sans,
    header: {
      cellBorderColor: p.line,
      LogoBgColor: p.text,
      LogoTextColor: p.bg,
    },
    signIn: {
      titleColor: p.text,
      errorMessage: { color: p.danger },
      label: { color: p.text2 },
      authCard: {
        borderRadius: '12px',
        borderColor: p.line,
        backgroundColor: p.raised,
        serviceNamecolor: p.text,
        serviceTextColor: p.muted,
      },
    },
    footer: {
      fontSize: '12px',
      span: { color: p.text2, fontWeight: 500 },
      p: { color: p.muted, fontWeight: 400 },
    },
    icons: { githubColor: p.text },
  },
  heading: {
    h1: { color: p.text },
    h3: { color: p.muted, fontSize: '13px' },
    h4: p.text,
    base: {
      fontFamily: fonts.sans,
      fontStyle: 'normal',
      fontWeight: 600,
      color: p.text,
    },
    variants: {
      1: { fontSize: '20px', lineHeight: '28px' },
      2: { fontSize: '16px', lineHeight: '24px' },
      3: {
        fontSize: '14px',
        lineHeight: '20px',
        fontWeight: 600,
        marginBottom: '12px',
      },
      4: { fontSize: '13px', lineHeight: '20px', fontWeight: 600 },
      5: { fontSize: '12px', lineHeight: '16px' },
      6: { fontSize: '12px', lineHeight: '16px' },
    },
  },
  code: {
    backgroundColor: p.sunk,
    color: p.text2,
  },
  checkbox: {
    label: p.muted,
    hint: p.muted,
  },
  breakpoints: {
    S: 768,
    M: 1024,
    L: 1440,
  },
  layout: {
    minWidth: '1200px',
    navBarWidth: '232px',
    navBarHeight: '48px',
    gutter: '24px',
    rightSidebarWidth: '70vw',
    filtersSidebarWidth: '300px',
    mainBackgroundColor: p.bg,
    stuffColor: p.sunk,
    stuffBorderColor: p.line,
    overlay: { backgroundColor: p.faint },
    socialLink: p.faint,
  },
  alert: {
    color: {
      error: p.dangerBg,
      success: p.okBg,
      warning: p.warnBg,
      info: p.raised,
      loading: p.raised,
      blank: p.raised,
      custom: p.raised,
    },
    text: {
      error: p.danger,
      success: p.ok,
      warning: p.warn,
      info: p.text,
      loading: p.text,
      blank: p.text,
      custom: p.text,
    },
    shadow: p.shadow,
  },
  circularAlert: {
    color: {
      error: p.danger,
      success: p.okDot,
      warning: p.warnDot,
      info: p.faint,
    },
  },
  connectEditWarning: p.warnBg,
  lastestVersionItem: {
    metaDataLabel: { color: p.muted },
  },
  icons: {
    chevronDownIcon: p.primaryText,
    editIcon: {
      normal: p.faint,
      hover: p.text,
      active: p.text,
      border: p.line,
    },
    closeIcon: {
      normal: p.faint,
      hover: p.text,
      active: p.text,
      border: p.line,
    },
    cancelIcon: p.faint,
    autoIcon: p.muted,
    fileIcon: p.muted,
    clockIcon: p.muted,
    arrowDownIcon: p.muted,
    moonIcon: p.muted,
    sunIcon: p.muted,
    infoIcon: p.faint,
    closeCircleIcon: p.faint,
    deleteIcon: p.danger,
    warningIcon: p.warnDot,
    warningRedIcon: { rectFill: p.dangerBg, pathFill: p.danger },
    messageToggleIcon: { normal: p.faint, hover: p.muted, active: p.text },
    verticalElipsisIcon: p.muted,
    liveIcon: { circleBig: p.dangerBg, circleSmall: p.danger },
    newFilterIcon: p.muted,
    closeModalIcon: p.faint,
    savedIcon: p.muted,
    dropdownArrowIcon: p.faint,
    github: { hover: p.text, active: p.muted },
    discord: { normal: p.faint, hover: '#5865F2', active: '#B8BEF9' },
    producthunt: { normal: p.faint, hover: '#FF6154', active: '#FFBDB8' },
    menuIcon: p.text,
    filterIcon: { normal: p.muted },
    ftsIcon: { normal: p.faint, active: p.text },
  },
  textArea: {
    borderColor: {
      normal: p.line,
      hover: p.lineStrong,
      focus: p.focus,
      disabled: p.line2,
    },
    color: {
      placeholder: {
        normal: p.faint,
        focus: { normal: 'transparent', readOnly: p.faint },
      },
      disabled: p.disabled,
      readOnly: p.text,
    },
    backgroundColor: { readOnly: p.sunk },
  },
  tag: {
    backgroundColor: {
      green: p.okBg,
      gray: p.chip,
      yellow: p.warnBg,
      white: p.chip,
      red: p.dangerBg,
      blue: p.selection,
      secondary: p.chipHover,
    },
    color: p.chipText,
    text: {
      green: p.ok,
      gray: p.chipText,
      yellow: p.warn,
      white: p.chipText,
      red: p.danger,
      blue: p.link,
      secondary: p.chipText,
    },
  },
  switch: {
    unchecked: p.switchOff,
    hover: p.switchOffHover,
    checked: p.primary,
    circle: p.switchKnob,
    disabled: p.line,
    checkedIcon: { backgroundColor: p.line },
  },
  pageLoader: {
    borderColor: p.text,
    borderBottomColor: p.bg,
  },
  topicFormLabel: { color: p.muted },
  dangerZone: {
    borderColor: p.danger,
    color: { title: p.danger, warningMessage: p.muted },
  },
  configList: { color: p.faint },
  tooltip: { bg: p.tooltip, text: p.tooltipText },
  topicsList: {
    color: { normal: p.text, hover: p.muted, active: p.text },
    backgroundColor: { hover: p.press, active: p.active },
  },
  statistics: {
    createdAtColor: p.muted,
    progressPctColor: p.text,
  },
  progressBar: {
    backgroundColor: p.sunk,
    compleatedColor: p.okDot,
    borderColor: p.line,
  },
  clusterConfigForm: {
    inputHintText: { secondary: p.muted },
    groupField: { backgroundColor: p.side },
    fileInput: { color: p.text },
  },
  alertBadge: {
    background: p.warnBg,
    content: { color: p.text },
    icon: { color: p.warnDot },
  },
  kafkaConectClusters: {
    statistics: { background: p.bg },
    statistic: {
      background: p.bg,
      count: { color: p.text },
      header: { color: p.muted },
    },
  },
  logo: { color: p.text },
  version: {
    currentVersion: { color: p.faint },
    commitLink: { color: p.muted },
  },
  default: {
    color: { normal: p.text },
    backgroundColor: p.bg,
    transparentColor: 'transparent',
  },
  link: { color: p.link, hoverColor: p.linkHover },
  user: { color: p.text2, hoverColor: p.muted },
  hr: { backgroundColor: p.line2 },
  pageHeading: {
    height: '64px',
    dividerColor: p.faint,
    title: { color: p.muted },
    backLink: { color: { normal: p.muted, hover: p.text } },
  },
  panelColor: { borderTop: 'none' },
  dropdown: {
    backgroundColor: p.raised,
    borderColor: p.line,
    shadow: p.shadow,
    item: {
      color: { normal: p.text, danger: p.danger },
      backgroundColor: { default: p.raised, hover: p.press },
    },
    button: {
      backgroundColor: { default: 'transparent', hover: p.press },
    },
  },
  ksqlDb: {
    query: {
      editor: {
        readonly: { background: p.sunk },
        activeLine: { backgroundColor: p.press },
        cell: { backgroundColor: p.line },
        layer: { backgroundColor: p.press },
        cursor: p.text,
        variable: p.danger,
        aceString: p.jsonString,
        codeMarker: p.warnBg,
      },
    },
  },
  button: {
    primary: {
      backgroundColor: {
        normal: p.primary,
        hover: p.primaryHover,
        active: p.primaryActive,
        disabled: p.primaryDisabled,
      },
      color: {
        normal: p.primaryText,
        hover: p.primaryText,
        active: p.primaryText,
        disabled: p.disabled,
      },
    },
    secondary: {
      backgroundColor: {
        normal: p.bg,
        hover: p.press,
        active: p.active,
        disabled: p.bg,
      },
      color: {
        normal: p.text,
        hover: p.text,
        active: p.text,
        disabled: p.disabled,
      },
    },
    danger: {
      backgroundColor: {
        normal: p.dangerSolid,
        hover: p.dangerSolidHover,
        active: p.dangerSolidActive,
        disabled: p.dangerSolidDisabled,
      },
      color: {
        normal: '#FFFFFF',
        hover: '#FFFFFF',
        active: '#FFFFFF',
        disabled: p.bg,
      },
    },
    text: {
      backgroundColor: {
        normal: 'transparent',
        hover: 'transparent',
        active: 'transparent',
        disabled: 'transparent',
      },
      color: {
        normal: p.text2,
        hover: p.text,
        active: p.muted,
        disabled: p.disabled,
      },
    },
    border: {
      normal: p.line,
      hover: p.lineStrong,
    },
    height: controlHeight,
    fontSize: { S: '12px', M: '13px', L: '14px' },
  },
  chips: {
    backgroundColor: {
      normal: p.chip,
      hover: p.chipHover,
      active: p.primary,
      hoverActive: p.primaryHover,
    },
    color: {
      normal: p.chipText,
      hover: p.chipText,
      active: p.primaryText,
      hoverActive: p.primaryText,
    },
  },
  menu: {
    header: { backgroundColor: p.bg },
    primary: {
      backgroundColor: {
        normal: 'transparent',
        hover: 'transparent',
        active: 'transparent',
      },
      color: { normal: p.muted, hover: p.text, active: p.text },
      statusIconColor: {
        online: p.okDot,
        offline: p.danger,
        initializing: p.warnDot,
      },
      chevronIconColor: p.faint,
      fontWeight: 600,
    },
    secondary: {
      backgroundColor: {
        normal: 'transparent',
        hover: p.press,
        active: p.bg,
      },
      color: { normal: p.muted, hover: p.text, active: p.text },
      fontWeight: 500,
    },
    side: p.side,
    activeBorder: p.line,
  },
  clusterMenu: { backgroundColor: clusterMenuColors },
  schema: {
    backgroundColor: {
      tr: p.sunk,
      div: p.bg,
      p: p.text2,
      textarea: p.sunk,
    },
  },
  modal: {
    color: p.text,
    backgroundColor: p.raised,
    border: { top: p.line, bottom: p.line, contrast: p.line },
    overlay: p.overlay,
    shadow: p.shadow,
    contentColor: p.muted,
  },
  confirmModal: { backgroundColor: p.raised },
  table: {
    actionBar: { backgroundColor: p.bg },
    th: {
      backgroundColor: { normal: p.bg },
      borderColor: p.line,
      color: {
        sortable: p.faint,
        normal: p.muted,
        hover: p.text,
        active: p.text,
      },
      previewColor: { normal: p.faint },
    },
    td: {
      borderTop: p.line2,
      color: { normal: p.text },
    },
    tr: {
      backgroundColor: {
        normal: p.bg,
        hover: p.hover,
        expanded: p.selection,
      },
    },
    link: {
      color: { normal: p.text, hover: p.link, active: p.text },
    },
    colored: {
      color: { attention: p.danger, warning: p.warn },
    },
    expander: {
      normal: p.faint,
      hover: p.muted,
      active: p.text,
      disabled: p.line,
    },
    pagination: {
      button: { background: p.primary, border: p.line },
      info: p.text,
    },
    filter: {
      multiSelect: {
        value: { color: p.text },
        filterIcon: {
          fill: { normal: p.faint, active: p.text, hover: p.text },
        },
      },
    },
    resizer: {
      background: { normal: p.lineStrong, active: p.text, hover: p.text },
    },
  },
  primaryTab: {
    height: '38px',
    color: {
      normal: p.muted,
      hover: p.text,
      active: p.text,
      disabled: p.disabled,
    },
    borderColor: { active: p.accent, nav: p.line },
    count: p.faint,
  },
  secondaryTab: {
    backgroundColor: { normal: p.bg, hover: p.press, active: p.chip },
    color: { normal: p.muted, hover: p.text, active: p.text },
  },
  select: {
    backgroundColor: { normal: p.bg, hover: p.hover, active: p.press },
    color: {
      normal: p.text,
      hover: p.text,
      active: p.text,
      disabled: p.disabled,
    },
    borderColor: {
      normal: p.line,
      hover: p.lineStrong,
      active: p.focus,
      disabled: p.line2,
    },
    optionList: {
      borderColor: p.line,
      scrollbar: { backgroundColor: p.lineStrong },
    },
    multiSelectOption: {
      checkbox: { backgroundColor: p.bg, borderColor: p.lineStrong },
    },
    label: p.muted,
  },
  input: {
    borderColor: {
      normal: p.line,
      hover: p.lineStrong,
      focus: p.focus,
      disabled: p.line2,
    },
    color: {
      normal: p.text,
      placeholder: { normal: p.faint, readOnly: p.faint },
      disabled: p.disabled,
      readOnly: p.text,
    },
    backgroundColor: { normal: p.bg, readOnly: p.sunk, disabled: p.sunk },
    error: p.danger,
    icon: { color: p.faint, hover: p.text },
    label: { color: p.text2 },
  },
  metrics: {
    backgroundColor: p.bg,
    sectionTitle: p.text,
    indicator: {
      titleColor: p.muted,
      warningTextColor: p.danger,
      lightTextColor: p.faint,
    },
    wrapper: p.bg,
    filters: { color: { icon: p.text, normal: p.muted } },
  },
  scrollbar: {
    trackColor: { normal: p.bg, active: p.sunk },
    thumbColor: { normal: p.lineStrong, active: p.faint },
  },
  consumerTopicContent: { td: { backgroundColor: p.side } },
  topicMetaData: {
    backgroundColor: p.bg,
    color: { label: p.muted, value: p.text, meta: p.faint },
    liderReplica: { color: p.ok },
    outOfSync: { color: p.danger },
  },
  viewer: {
    wrapper: { backgroundColor: p.bg, color: p.text },
  },
  activeFilter: { color: p.text2, backgroundColor: p.chip },
  savedFilter: { filterName: p.text, color: p.faint },
  editFilter: { textColor: p.muted, deleteIconColor: p.muted },
  json: {
    key: p.jsonKey,
    string: p.jsonString,
    number: p.jsonNumber,
    punctuation: p.jsonPunct,
  },
  selection: {
    backgroundColor: p.selection,
    borderColor: p.selectionLine,
  },
  acl: {
    table: { deleteIcon: p.muted },
    create: {
      radioButtons: {
        green: {
          normal: { background: p.bg, text: p.muted, border: p.line },
          active: { background: p.ok, text: p.bg, border: p.ok },
          hover: { background: p.okBg, text: p.ok, border: p.ok },
        },
        gray: {
          normal: { background: p.bg, text: p.muted, border: p.line },
          active: { background: p.chip, text: p.text, border: p.lineStrong },
          hover: { background: p.press, text: p.text, border: p.lineStrong },
        },
        red: {
          normal: { background: p.bg, text: p.muted, border: p.line },
          active: { background: p.danger, text: p.bg, border: p.danger },
          hover: { background: p.dangerBg, text: p.danger, border: p.danger },
        },
      },
    },
  },
  clusterColorPicker: {
    backgroundColor: clusterColors,
    outline: p.text,
    transparentCircle: { border: p.lineStrong, cross: p.faint },
  },
  lag: {
    down: p.ok,
    up: p.orange,
    same: p.text,
    none: p.text,
  },
});

export const theme = buildTheme(lightPalette);

export type ThemeType = typeof theme;

export type ClusterColorKey =
  keyof ThemeType['clusterColorPicker']['backgroundColor'];

export const darkTheme: ThemeType = buildTheme(darkPalette);
