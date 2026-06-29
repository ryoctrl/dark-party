import chroma from 'chroma-js';
import { text, theme } from './colors';

/** Add alpha to a hex color and return an `#rrggbbaa` string. */
const alpha = (color: string, value: number): string =>
  chroma(color).alpha(value).hex();

const transparent = '#00000000';

/** Build a single Zed syntax style entry. */
const syntax = (
  color: string,
  fontStyle: 'italic' | null = null,
  fontWeight: number | null = null
) => ({
  color,
  font_style: fontStyle,
  font_weight: fontWeight,
});

/**
 * Dark Party theme for the Zed editor.
 *
 * Generated from the same palette (`./colors`) that drives the VSCode theme,
 * mapped to the Zed theme schema (v0.2.0). The TextMate scopes used by VSCode
 * are collapsed into Zed's simplified syntax keys, preserving the original
 * Dracula base + One Dark Pro token colors.
 */
const darkPartyZed = {
  $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
  name: 'Dark Party',
  author: 'Latif Sulistyo',
  themes: [
    {
      name: 'Dark Party',
      appearance: 'dark' as const,
      style: {
        // Surfaces & borders
        border: theme.backgroundDarker,
        'border.variant': theme.backgroundDarker,
        'border.focused': theme.purple,
        'border.selected': theme.purple,
        'border.transparent': transparent,
        'border.disabled': theme.backgroundLight,
        'elevated_surface.background': theme.backgroundDark,
        'surface.background': theme.backgroundDark,
        background: theme.background,

        // Elements
        'element.background': theme.backgroundLight,
        'element.hover': theme.lineHighlight,
        'element.active': theme.selection,
        'element.selected': theme.selection,
        'element.disabled': theme.backgroundLight,
        'drop_target.background': theme.tabDropBackground,
        'ghost_element.background': transparent,
        'ghost_element.hover': theme.lineHighlight,
        'ghost_element.active': theme.selection,
        'ghost_element.selected': theme.selection,
        'ghost_element.disabled': transparent,

        // Text
        text: theme.foreground,
        'text.muted': theme.comment,
        'text.placeholder': theme.comment,
        'text.disabled': theme.comment,
        'text.accent': theme.purple,

        // Icons
        icon: theme.foreground,
        'icon.muted': theme.comment,
        'icon.disabled': theme.comment,
        'icon.placeholder': theme.comment,
        'icon.accent': theme.purple,

        // Bars & panels
        'status_bar.background': theme.backgroundDarker,
        'title_bar.background': theme.backgroundDark,
        'title_bar.inactive_background': theme.backgroundDarker,
        'toolbar.background': theme.background,
        'tab_bar.background': theme.backgroundDarker,
        'tab.inactive_background': theme.backgroundDark,
        'tab.active_background': theme.background,
        'search.match_background': alpha(theme.orange, 0.5),
        'panel.background': theme.backgroundDark,
        'panel.focused_border': theme.purple,
        'pane.focused_border': theme.purple,

        // Scrollbar
        'scrollbar.thumb.background': alpha(theme.brightWhite, 0.1),
        'scrollbar.thumb.hover_background': alpha(theme.brightWhite, 0.2),
        'scrollbar.thumb.border': transparent,
        'scrollbar.track.background': transparent,
        'scrollbar.track.border': theme.backgroundDarker,

        // Editor
        'editor.foreground': theme.foreground,
        'editor.background': theme.background,
        'editor.gutter.background': theme.background,
        'editor.subheader.background': theme.backgroundDark,
        'editor.active_line.background': theme.lineHighlight,
        'editor.highlighted_line.background': theme.lineHighlight,
        'editor.line_number': theme.comment,
        'editor.active_line_number': theme.foreground,
        'editor.invisible': theme.comment,
        'editor.wrap_guide': theme.nonText,
        'editor.active_wrap_guide': alpha(theme.brightWhite, 0.27),
        'editor.document_highlight.read_background': alpha(theme.cyan, 0.31),
        'editor.document_highlight.write_background': alpha(theme.green, 0.31),

        // Links
        'link_text.hover': theme.cyan,

        // Status / VCS
        conflict: theme.orange,
        'conflict.background': alpha(theme.orange, 0.15),
        'conflict.border': alpha(theme.orange, 0.4),
        created: theme.green,
        'created.background': alpha(theme.green, 0.15),
        'created.border': alpha(theme.green, 0.4),
        deleted: theme.red,
        'deleted.background': alpha(theme.red, 0.15),
        'deleted.border': alpha(theme.red, 0.4),
        error: theme.red,
        'error.background': alpha(theme.red, 0.15),
        'error.border': alpha(theme.red, 0.4),
        hidden: theme.comment,
        'hidden.background': theme.backgroundDark,
        'hidden.border': theme.backgroundDarker,
        hint: theme.comment,
        'hint.background': alpha(theme.comment, 0.15),
        'hint.border': alpha(theme.comment, 0.4),
        ignored: theme.comment,
        'ignored.background': theme.backgroundDark,
        'ignored.border': theme.backgroundDarker,
        info: theme.cyan,
        'info.background': alpha(theme.cyan, 0.15),
        'info.border': alpha(theme.cyan, 0.4),
        modified: theme.cyan,
        'modified.background': alpha(theme.cyan, 0.15),
        'modified.border': alpha(theme.cyan, 0.4),
        predictive: theme.comment,
        'predictive.background': theme.backgroundDark,
        'predictive.border': theme.backgroundDarker,
        renamed: theme.blue,
        'renamed.background': alpha(theme.blue, 0.15),
        'renamed.border': alpha(theme.blue, 0.4),
        success: theme.green,
        'success.background': alpha(theme.green, 0.15),
        'success.border': alpha(theme.green, 0.4),
        unreachable: theme.comment,
        'unreachable.background': theme.backgroundDark,
        'unreachable.border': theme.backgroundDarker,
        warning: theme.orange,
        'warning.background': alpha(theme.orange, 0.15),
        'warning.border': alpha(theme.orange, 0.4),

        // Terminal
        'terminal.background': theme.background,
        'terminal.foreground': theme.foreground,
        'terminal.bright_foreground': theme.brightWhite,
        'terminal.dim_foreground': theme.comment,
        'terminal.ansi.black': theme.black,
        'terminal.ansi.red': theme.red,
        'terminal.ansi.green': theme.green,
        'terminal.ansi.yellow': theme.yellow,
        'terminal.ansi.blue': theme.blue,
        'terminal.ansi.magenta': theme.magenta,
        'terminal.ansi.cyan': theme.cyan,
        'terminal.ansi.white': theme.white,
        'terminal.ansi.bright_black': theme.brightBlack,
        'terminal.ansi.bright_red': theme.brightRed,
        'terminal.ansi.bright_green': theme.brightGreen,
        'terminal.ansi.bright_yellow': theme.brightYellow,
        'terminal.ansi.bright_blue': theme.brightBlue,
        'terminal.ansi.bright_magenta': theme.brightMagenta,
        'terminal.ansi.bright_cyan': theme.brightCyan,
        'terminal.ansi.bright_white': theme.brightWhite,

        // Cursor / selection players
        players: [
          {
            cursor: theme.magenta,
            background: theme.magenta,
            selection: theme.selection,
          },
          {
            cursor: theme.purple,
            background: theme.purple,
            selection: alpha(theme.purple, 0.24),
          },
          {
            cursor: theme.cyan,
            background: theme.cyan,
            selection: alpha(theme.cyan, 0.24),
          },
          {
            cursor: theme.green,
            background: theme.green,
            selection: alpha(theme.green, 0.24),
          },
          {
            cursor: theme.orange,
            background: theme.orange,
            selection: alpha(theme.orange, 0.24),
          },
          {
            cursor: theme.yellow,
            background: theme.yellow,
            selection: alpha(theme.yellow, 0.24),
          },
          {
            cursor: theme.brightBlue,
            background: theme.brightBlue,
            selection: alpha(theme.brightBlue, 0.24),
          },
          {
            cursor: theme.red,
            background: theme.red,
            selection: alpha(theme.red, 0.24),
          },
        ],

        // Syntax — TextMate scopes collapsed into Zed's simplified keys.
        syntax: {
          attribute: syntax(text.whiskey),
          boolean: syntax(text.whiskey),
          comment: syntax(text.lightDark, 'italic'),
          'comment.doc': syntax(text.lightDark, 'italic'),
          constant: syntax(text.whiskey),
          constructor: syntax(text.chalky),
          embedded: syntax(theme.foreground),
          emphasis: syntax(text.malibu, 'italic'),
          'emphasis.strong': syntax(text.whiskey, null, 700),
          enum: syntax(text.chalky),
          function: syntax(text.malibu),
          hint: syntax(theme.comment, 'italic'),
          keyword: syntax(text.purple),
          label: syntax(text.malibu),
          link_text: syntax(text.coral),
          link_uri: syntax(text.green),
          number: syntax(text.whiskey),
          operator: syntax(text.lightWhite),
          predictive: syntax(theme.comment, 'italic'),
          preproc: syntax(text.coral),
          primary: syntax(theme.foreground),
          property: syntax(text.coral),
          punctuation: syntax(text.lightWhite),
          'punctuation.bracket': syntax(text.lightWhite),
          'punctuation.delimiter': syntax(text.lightWhite),
          'punctuation.list_marker': syntax(text.coral),
          'punctuation.special': syntax(text.fountainBlue),
          string: syntax(text.green),
          'string.escape': syntax(text.fountainBlue),
          'string.regex': syntax(text.green),
          'string.special': syntax(text.whiskey),
          'string.special.symbol': syntax(text.whiskey),
          tag: syntax(text.coral),
          'text.literal': syntax(text.green),
          title: syntax(text.coral, null, 700),
          type: syntax(text.chalky),
          variable: syntax(text.coral),
          'variable.special': syntax(text.coral),
          variant: syntax(text.whiskey),
        },
      },
    },
  ],
};

export default darkPartyZed;
