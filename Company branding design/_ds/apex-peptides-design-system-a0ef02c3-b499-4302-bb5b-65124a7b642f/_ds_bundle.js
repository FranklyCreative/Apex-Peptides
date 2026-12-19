/* @ds-bundle: {"format":4,"namespace":"ApexPeptidesDesignSystem_a0ef02","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Badge","sourcePath":"components/data/Badge.jsx"},{"name":"Tag","sourcePath":"components/data/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Card","sourcePath":"components/layout/Card.jsx"},{"name":"Icon","sourcePath":"components/media/Icon.jsx"},{"name":"AnnounceBar","sourcePath":"components/navigation/AnnounceBar.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"e51ac0eb1bf4","components/actions/IconButton.jsx":"f0df91494bc2","components/data/Badge.jsx":"34400c58aba5","components/data/Tag.jsx":"835d051b0a5d","components/feedback/Dialog.jsx":"9fa2a630d38b","components/feedback/Tooltip.jsx":"4cf5532548f0","components/forms/Checkbox.jsx":"29589bea6d14","components/forms/Input.jsx":"db81857536b4","components/forms/Radio.jsx":"294a36278f29","components/forms/Select.jsx":"b5008ba61ef4","components/forms/Switch.jsx":"06a598eb5f14","components/layout/Card.jsx":"a418d851bbf4","components/media/Icon.jsx":"c29d70394eca","components/navigation/AnnounceBar.jsx":"8b189dc3b8a0","components/navigation/SiteFooter.jsx":"e4f678d89f7e","components/navigation/SiteHeader.jsx":"23a7eadeb287","components/navigation/Tabs.jsx":"699f7d809169","ui_kits/storefront/Cart.jsx":"d548f8f681f6","ui_kits/storefront/Chrome.jsx":"7cefc134ab8c","ui_kits/storefront/Home.jsx":"ad4e2447be1f","ui_kits/storefront/Product.jsx":"9680b5e8a60c","ui_kits/storefront/data.jsx":"4e4e34de76df"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ApexPeptidesDesignSystem_a0ef02 = window.ApexPeptidesDesignSystem_a0ef02 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Apex Peptides primary control. Restraint-first: solid=ink, accent=moss,
 * outline + ghost for secondary. Small radius, quiet motion.
 */
function Button({
  variant = 'solid',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  iconLeft = null,
  iconRight = null,
  children,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      height: 34,
      padding: '0 14px',
      font: 'var(--text-sm)',
      gap: 8
    },
    md: {
      height: 42,
      padding: '0 20px',
      font: 'var(--text-base)',
      gap: 9
    },
    lg: {
      height: 50,
      padding: '0 28px',
      font: 'var(--text-lg)',
      gap: 10
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    solid: {
      background: 'var(--action)',
      color: 'var(--action-contrast)',
      border: '1px solid var(--action)'
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--accent-contrast)',
      border: '1px solid var(--accent)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
      border: '1px solid transparent'
    }
  };
  const v = variants[variant] || variants.solid;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    "data-variant": variant,
    className: "apx-btn",
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      fontFamily: 'var(--font-sans)',
      fontSize: s.font,
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '0.01em',
      lineHeight: 1,
      borderRadius: 'var(--radius-sm)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)',
      whiteSpace: 'nowrap',
      ...v,
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Square control for a single icon action (close, menu, cart, etc.).
 * Mirrors Button variants at reduced footprint.
 */
function IconButton({
  variant = 'ghost',
  size = 'md',
  disabled = false,
  label,
  children,
  style,
  ...rest
}) {
  const dims = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const d = dims[size] || dims.md;
  const variants = {
    solid: {
      background: 'var(--action)',
      color: 'var(--action-contrast)',
      border: '1px solid var(--action)'
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--accent-contrast)',
      border: '1px solid var(--accent)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
      border: '1px solid transparent'
    }
  };
  const v = variants[variant] || variants.ghost;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    className: "apx-iconbtn",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: d,
      height: d,
      borderRadius: 'var(--radius-sm)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)',
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Small status label. Tones map to semantic palette. */
function Badge({
  tone = 'neutral',
  variant = 'soft',
  children,
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      fg: 'var(--ink-700)',
      bg: 'var(--bone-200)',
      bd: 'var(--border-default)'
    },
    accent: {
      fg: 'var(--moss-600)',
      bg: 'var(--moss-100)',
      bd: 'var(--moss-200)'
    },
    success: {
      fg: 'var(--moss-600)',
      bg: 'var(--moss-100)',
      bd: 'var(--moss-200)'
    },
    warning: {
      fg: 'var(--amber-500)',
      bg: '#F6ECD9',
      bd: '#E7CE9E'
    },
    danger: {
      fg: 'var(--brick-500)',
      bg: '#F4DED9',
      bd: '#E3B4AC'
    },
    brass: {
      fg: 'var(--brass-600)',
      bg: '#F3EAD3',
      bd: 'var(--brass-300)'
    }
  };
  const t = tones[tone] || tones.neutral;
  const solid = variant === 'solid';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '3px 9px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '0.02em',
      lineHeight: 1.4,
      borderRadius: 'var(--radius-xs)',
      color: solid ? '#fff' : t.fg,
      background: solid ? t.fg : t.bg,
      border: `1px solid ${solid ? 'transparent' : t.bd}`,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Removable/selectable descriptor chip (e.g. filters, ingredients). */
function Tag({
  selected = false,
  onRemove,
  children,
  style,
  ...rest
}) {
  const extractText = node => {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(extractText).join(' ');
    if (React.isValidElement(node)) return extractText(node.props?.children);
    return '';
  };
  const labelText = extractText(children).replace(/\s+/g, ' ').trim();
  const removeLabel = labelText ? `Remove ${labelText}` : 'Remove';
  const isInteractive = typeof rest.onClick === 'function';
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '5px 10px',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    fontWeight: 'var(--weight-medium)',
    lineHeight: 1.2,
    borderRadius: 'var(--radius-pill)',
    color: selected ? 'var(--accent-contrast)' : 'var(--text-body)',
    background: selected ? 'var(--accent)' : 'var(--surface-card)',
    border: `1px solid ${selected ? 'var(--accent)' : 'var(--border-default)'}`,
    cursor: isInteractive ? 'pointer' : 'default',
    ...style
  };
  const removeBtn = onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": removeLabel,
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 24,
      minHeight: 24,
      margin: '-4px -6px -4px 0',
      border: 'none',
      background: 'none',
      padding: 0,
      borderRadius: 'var(--radius-pill)',
      cursor: 'pointer',
      color: 'inherit',
      opacity: 0.75
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  })));
  if (isInteractive && !onRemove) {
    return /*#__PURE__*/React.createElement("button", _extends({
      type: "button",
      "aria-pressed": !!selected,
      style: {
        appearance: 'none',
        ...baseStyle
      }
    }, rest), children);
  }
  if (isInteractive && onRemove) {
    const {
      onClick,
      ...spanRest
    } = rest;
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        ...baseStyle,
        padding: '0 6px 0 0',
        gap: 2
      }
    }, spanRest), /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-pressed": !!selected,
      onClick: onClick,
      style: {
        appearance: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        border: 'none',
        background: 'none',
        color: 'inherit',
        font: 'inherit',
        lineHeight: 'inherit',
        padding: '5px 4px 5px 10px',
        borderRadius: 'var(--radius-pill)',
        cursor: 'pointer'
      }
    }, children), removeBtn);
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    style: baseStyle
  }, rest), children, removeBtn);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Centered modal dialog with scrim. Render conditionally on `open`. */
function Dialog({
  open,
  onClose,
  title,
  footer,
  width = 480,
  children,
  style,
  ...rest
}) {
  const titleId = React.useId();
  const dialogRef = React.useRef(null);
  const prevFocusRef = React.useRef(null);
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;
  React.useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement;
    const FOCUSABLE = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () => {
      const root = dialogRef.current;
      if (!root) return [];
      return Array.from(root.querySelectorAll(FOCUSABLE)).filter(el => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true' && (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0));
    };
    const initialNodes = getFocusable();
    if (initialNodes.length > 0) {
      initialNodes[0].focus();
    } else {
      dialogRef.current?.focus();
    }
    const onKey = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (e.key === 'Tab') {
        const root = dialogRef.current;
        if (!root) return;
        const nodes = getFocusable();
        if (nodes.length === 0) {
          e.preventDefault();
          root.focus();
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !root.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !root.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      const prev = prevFocusRef.current;
      if (prev && prev.isConnected && typeof prev.focus === 'function') {
        prev.focus();
      }
    };
  }, [open]);
  if (!open) return null;
  const labelledBy = rest['aria-labelledby'] || (title ? titleId : undefined);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-5)',
      background: 'rgba(19, 22, 20, 0.44)',
      backdropFilter: 'blur(2px)',
      animation: 'apxFade var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    ref: dialogRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": labelledBy,
    tabIndex: -1,
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-sans)',
      overflow: 'hidden',
      animation: 'apxRise var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-5) var(--space-5) var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-h3)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Close",
    onClick: onClose,
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 28,
      minHeight: 28,
      padding: 4
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: title ? '0 var(--space-5) var(--space-5)' : 'var(--space-5)',
      color: 'var(--text-body)',
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-normal)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-3)',
      padding: 'var(--space-4) var(--space-5)',
      borderTop: '1px solid var(--border-hairline)',
      background: 'var(--surface-sunken)'
    }
  }, footer)), /*#__PURE__*/React.createElement("style", null, `@keyframes apxFade{from{opacity:0}to{opacity:1}}@keyframes apxRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/** Hover/focus tooltip. Wraps a single child trigger. */
function Tooltip({
  label,
  side = 'top',
  children,
  style
}) {
  const [show, setShow] = React.useState(false);
  const tipId = React.useId();
  const wrapperRef = React.useRef(null);
  const closeTimerRef = React.useRef(null);
  const clearCloseTimer = () => {
    if (closeTimerRef.current != null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };
  const openTip = () => {
    clearCloseTimer();
    setShow(true);
  };
  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setShow(false);
    }, 120);
  };
  React.useEffect(() => clearCloseTimer, []);
  React.useEffect(() => {
    if (!show) return;
    const onKey = e => {
      if (e.key === 'Escape') {
        clearCloseTimer();
        setShow(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [show]);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      paddingBottom: 8
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      paddingTop: 8
    },
    left: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      paddingRight: 8
    },
    right: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      paddingLeft: 8
    }
  };
  const trigger = React.isValidElement(children) ? React.cloneElement(children, {
    'aria-describedby': show ? [children.props?.['aria-describedby'], tipId].filter(Boolean).join(' ') : children.props?.['aria-describedby']
  }) : children;
  return /*#__PURE__*/React.createElement("span", {
    ref: wrapperRef,
    "aria-describedby": !React.isValidElement(children) && show ? tipId : undefined,
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    },
    onMouseEnter: openTip,
    onMouseLeave: scheduleClose,
    onFocus: openTip,
    onBlur: e => {
      if (!wrapperRef.current?.contains(e.relatedTarget)) {
        clearCloseTimer();
        setShow(false);
      }
    }
  }, trigger, show && /*#__PURE__*/React.createElement("span", {
    onMouseEnter: openTip,
    onMouseLeave: scheduleClose,
    style: {
      position: 'absolute',
      zIndex: 900,
      ...(pos[side] || pos.top)
    }
  }, /*#__PURE__*/React.createElement("span", {
    id: tipId,
    role: "tooltip",
    style: {
      display: 'inline-block',
      whiteSpace: 'nowrap',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--ink-900)',
      color: 'var(--bone-50)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.01em',
      boxShadow: 'var(--shadow-md)',
      animation: 'apxTip var(--dur-fast) var(--ease-standard)'
    }
  }, label, /*#__PURE__*/React.createElement("style", null, `@keyframes apxTip{from{opacity:0}to{opacity:1}}`))));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox with label. Controlled or uncontrolled. */
function Checkbox({
  label,
  checked,
  defaultChecked,
  disabled,
  id,
  onChange,
  style,
  ...rest
}) {
  const autoId = React.useId();
  const cbId = id || autoId;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : internal;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: cbId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-body)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: cbId,
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (!isControlled) setInternal(e.target.checked);
      onChange?.(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20,
      height: 20,
      flexShrink: 0,
      borderRadius: 'var(--radius-xs)',
      border: `1.5px solid ${on ? 'var(--accent)' : 'var(--border-strong)'}`,
      background: on ? 'var(--accent)' : 'var(--surface-card)',
      transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)'
    }
  }, on && /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }))), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Text input with optional label, hint, and error. Hairline border, small
 * radius, moss focus ring.
 */
function Input({
  label,
  hint,
  error,
  size = 'md',
  prefix = null,
  suffix = null,
  id,
  style,
  ...rest
}) {
  const autoId = React.useId();
  const inputId = id || autoId;
  const heights = {
    sm: 36,
    md: 44,
    lg: 52
  };
  const h = heights[size] || heights.md;
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-body)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: h,
      padding: '0 12px',
      background: 'var(--surface-card)',
      border: `1px solid ${error ? 'var(--danger)' : focused ? 'var(--accent)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-sm)',
      boxShadow: focused ? '0 0 0 3px var(--focus-ring)' : 'none',
      transition: 'border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)'
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      display: 'inline-flex'
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    onFocus: e => {
      setFocused(true);
      rest.onFocus?.(e);
    },
    onBlur: e => {
      setFocused(false);
      rest.onBlur?.(e);
    }
  }, rest, {
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-strong)',
      minWidth: 0
    }
  })), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      display: 'inline-flex'
    }
  }, suffix)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Radio with label. Group by shared `name`. */
function Radio({
  label,
  checked,
  defaultChecked,
  disabled,
  id,
  name,
  value,
  onChange,
  style,
  ...rest
}) {
  const autoId = React.useId();
  const rId = id || autoId;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : internal;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: rId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-body)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: rId,
    type: "radio",
    name: name,
    value: value,
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (!isControlled) setInternal(e.target.checked);
      onChange?.(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20,
      height: 20,
      flexShrink: 0,
      borderRadius: '50%',
      border: `1.5px solid ${on ? 'var(--accent)' : 'var(--border-strong)'}`,
      background: 'var(--surface-card)',
      transition: 'border-color var(--dur-fast) var(--ease-standard)'
    }
  }, on && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--accent)'
    }
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native select styled to match Input. */
function Select({
  label,
  hint,
  error,
  size = 'md',
  children,
  id,
  style,
  ...rest
}) {
  const autoId = React.useId();
  const selId = id || autoId;
  const heights = {
    sm: 36,
    md: 44,
    lg: 52
  };
  const h = heights[size] || heights.md;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-body)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId
  }, rest, {
    style: {
      appearance: 'none',
      width: '100%',
      height: h,
      padding: '0 40px 0 12px',
      background: 'var(--surface-card)',
      border: `1px solid ${error ? 'var(--danger)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-strong)',
      cursor: 'pointer',
      outline: 'none'
    }
  }), children), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Toggle switch. */
function Switch({
  label,
  checked,
  defaultChecked,
  disabled,
  id,
  onChange,
  style,
  ...rest
}) {
  const autoId = React.useId();
  const sId = id || autoId;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : internal;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: sId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-body)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: sId,
    type: "checkbox",
    role: "switch",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (!isControlled) setInternal(e.target.checked);
      onChange?.(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 40,
      height: 24,
      flexShrink: 0,
      borderRadius: 'var(--radius-pill)',
      background: on ? 'var(--accent)' : 'var(--bone-300)',
      transition: 'background var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 19 : 3,
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-xs)',
      transition: 'left var(--dur-base) var(--ease-out)'
    }
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/layout/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Surface container. `interactive` adds hover lift for clickable cards. */
function Card({
  variant = 'default',
  interactive = false,
  padding = 'md',
  as,
  href,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const pads = {
    none: 0,
    sm: 'var(--space-4)',
    md: 'var(--space-5)',
    lg: 'var(--space-6)'
  };
  const variants = {
    default: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)',
      boxShadow: 'var(--shadow-sm)'
    },
    flat: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-default)',
      boxShadow: 'none'
    },
    inverse: {
      background: 'var(--surface-inverse)',
      border: '1px solid var(--border-on-dark)',
      boxShadow: 'var(--shadow-md)',
      color: 'var(--text-on-dark)'
    }
  };
  const v = variants[variant] || variants.default;
  const tag = as || (href ? 'a' : interactive && typeof rest.onClick === 'function' ? 'button' : 'div');
  const nativeProps = tag === 'a' ? {
    href
  } : tag === 'button' ? {
    type: rest.type || 'button'
  } : {};
  const nativeStyle = tag === 'a' ? {
    display: 'block',
    textDecoration: 'none',
    color: 'inherit'
  } : tag === 'button' ? {
    appearance: 'none',
    width: '100%',
    textAlign: 'left',
    font: 'inherit',
    color: 'inherit'
  } : {};
  return /*#__PURE__*/React.createElement(tag, _extends({
    ...nativeProps,
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      position: interactive ? 'relative' : undefined,
      borderRadius: 'var(--radius-lg)',
      padding: pads[padding] ?? pads.md,
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
      cursor: interactive ? 'pointer' : 'default',
      transform: hover ? 'translateY(-2px)' : 'none',
      boxShadow: hover ? 'var(--shadow-md)' : v.boxShadow,
      ...v,
      ...nativeStyle,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Card.jsx", error: String((e && e.message) || e) }); }

// components/media/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon wrapper around Lucide (https://lucide.dev) — the Apex Peptides icon set.
 * Renders a Lucide glyph by name. Requires the Lucide script to be present on
 * the page (CDN or bundle); it self-initializes on mount.
 * Intentional addition: no icon set existed in the (empty) source, so Lucide
 * was adopted for its thin, precise, clinical stroke.
 */
function Icon({
  name,
  size = 20,
  strokeWidth = 1.75,
  color = 'currentColor',
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide && ref.current) {
      window.lucide.createIcons({
        nameAttr: 'data-lucide',
        el: ref.current
      });
    }
  }, [name]);
  return /*#__PURE__*/React.createElement("i", _extends({
    ref: ref,
    "data-lucide": name,
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      color,
      // strokeWidth applied to the generated <svg> via CSS var fallback
      ['--lucide-stroke']: strokeWidth,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Icon.jsx", error: String((e && e.message) || e) }); }

// components/navigation/AnnounceBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Slim top announcement bar — ink background, tracked all-caps bone text.
 * Site-wide trust / shipping message. Keep copy factual and brand-voiced.
 */
function AnnounceBar({
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--ink-900)',
      color: 'var(--bone-100)',
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      fontWeight: 'var(--weight-semibold)',
      padding: '9px 16px',
      ...style
    }
  }, rest), children ?? 'Third-party tested · Certificate of analysis with every order · Complimentary cold-chain shipping over $250');
}
Object.assign(__ds_scope, { AnnounceBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/AnnounceBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Site footer: ink background, wordmark + brand line, link columns, and the
 * load-bearing "for laboratory research use only" disclaimer. Shared across
 * every page. `columns` overrides the default Shop / Learn / Company groups.
 */
function SiteFooter({
  columns,
  brand,
  tagline,
  legal,
  meta,
  style,
  ...rest
}) {
  const cols = columns ?? [{
    title: 'Shop',
    items: ['Catalog', 'Best sellers', 'New arrivals', 'Bundles']
  }, {
    title: 'Learn',
    items: ['Protocols', 'Testing standards', 'Journal', 'FAQ']
  }, {
    title: 'Company',
    items: ['About', 'Sourcing', 'Contact', 'Wholesale']
  }];
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: 'var(--ink-900)',
      color: 'var(--bone-200)',
      padding: '56px 32px 40px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr repeat(3, 1fr)',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 22,
      color: 'var(--bone-50)'
    }
  }, brand ?? /*#__PURE__*/React.createElement(React.Fragment, null, "Apex", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--moss-400)'
    }
  }, "\xB7"), "Peptides")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 12,
      fontSize: 'var(--text-sm)',
      lineHeight: 1.6,
      color: 'var(--bone-300)',
      maxWidth: 260
    }
  }, tagline ?? "Research-grade peptides, sourced and verified to a standard we'd stake our name on.")), cols.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      color: 'var(--bone-400)',
      marginBottom: 14
    }
  }, col.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, col.items.map(item => {
    const label = typeof item === 'string' ? item : item.label;
    const href = typeof item === 'string' ? '#' : item.href ?? '#';
    return /*#__PURE__*/React.createElement("a", {
      key: label,
      href: href,
      style: {
        fontSize: 'var(--text-sm)',
        color: 'var(--bone-200)',
        textDecoration: 'none',
        cursor: 'pointer',
        width: 'fit-content'
      },
      onMouseEnter: e => e.currentTarget.style.color = 'var(--bone-50)',
      onMouseLeave: e => e.currentTarget.style.color = 'var(--bone-200)'
    }, label);
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '40px auto 0',
      paddingTop: 20,
      borderTop: '1px solid var(--border-on-dark)',
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 'var(--text-xs)',
      color: 'var(--bone-400)'
    }
  }, /*#__PURE__*/React.createElement("span", null, legal ?? '© 2026 Apex Peptides. For laboratory research use only.'), /*#__PURE__*/React.createElement("span", null, meta ?? 'Privacy · Terms · Compliance')));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Site header: glass sticky bar with the Apex·Peptides wordmark, primary nav,
 * and utility icons (search / account / cart). Shared across every page so
 * navigation stays coherent site-wide. Requires the Lucide script on the page
 * for the utility icons (self-initializes on mount).
 *
 * links: [{ label, key, href }]  — `active` matches a link's `key`.
 */
function SiteHeader({
  brand,
  links,
  active,
  cartCount = 0,
  onNav,
  style,
  ...rest
}) {
  const iconRef = React.useRef(null);
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide && iconRef.current) {
      window.lucide.createIcons({
        el: iconRef.current
      });
    }
  });
  const navLinks = links ?? [{
    label: 'Catalog',
    key: 'catalog',
    href: '#'
  }, {
    label: 'Protocols',
    key: 'protocols',
    href: '#'
  }, {
    label: 'Testing',
    key: 'testing',
    href: '#'
  }, {
    label: 'Journal',
    key: 'journal',
    href: '#'
  }];
  const go = (e, l) => {
    if (onNav) {
      e.preventDefault();
      onNav(l.key);
    }
  };
  const util = (name, label) => /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": label,
    onClick: e => onNav && e.preventDefault(),
    style: {
      color: 'var(--text-muted)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 24,
      minHeight: 24,
      padding: 4,
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-xs)',
      textDecoration: 'none'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--text-strong)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--text-muted)'
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    style: {
      width: 19,
      height: 19
    }
  }));
  return /*#__PURE__*/React.createElement("header", _extends({
    ref: iconRef,
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(245,242,234,0.86)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-hairline)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 32px',
      height: 68,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      if (onNav) {
        e.preventDefault();
        onNav('home');
      }
    },
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 22,
      letterSpacing: '-0.01em',
      color: 'var(--ink-900)',
      textDecoration: 'none',
      cursor: 'pointer'
    }
  }, brand ?? /*#__PURE__*/React.createElement(React.Fragment, null, "Apex", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--moss-500)'
    }
  }, "\xB7"), "Peptides")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 30
    }
  }, navLinks.map(l => {
    const on = active === l.key;
    return /*#__PURE__*/React.createElement("a", {
      key: l.key,
      href: l.href ?? '#',
      "aria-current": on ? 'page' : undefined,
      onClick: e => go(e, l),
      style: {
        fontSize: 'var(--text-sm)',
        fontWeight: 500,
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'color var(--dur-fast) var(--ease-standard)'
      },
      onMouseEnter: e => e.currentTarget.style.color = 'var(--text-strong)',
      onMouseLeave: e => e.currentTarget.style.color = on ? 'var(--text-strong)' : 'var(--text-muted)'
    }, l.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, util('search', 'Search'), util('user', 'Account'), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, util('shopping-bag', 'Cart'), cartCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -6,
      right: -8,
      minWidth: 16,
      height: 16,
      padding: '0 4px',
      borderRadius: 8,
      background: 'var(--moss-500)',
      color: '#fff',
      fontSize: 10,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, cartCount)))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Underline tab strip. Controlled via `value`/`onChange` or uncontrolled.
 * items: [{ value, label }]
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  idPrefix,
  style,
  ...rest
}) {
  const autoId = React.useId();
  const prefix = idPrefix || autoId;
  const tabRefs = React.useRef([]);
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = isControlled ? value : internal;
  const activeIndex = items.findIndex(it => it.value === active);
  const focusableIndex = activeIndex >= 0 ? activeIndex : 0;
  const select = v => {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };
  const onKeyDown = (e, idx) => {
    if (!items.length) return;
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % items.length;else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + items.length) % items.length;else if (e.key === 'Home') nextIdx = 0;else if (e.key === 'End') nextIdx = items.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      select(items[nextIdx].value);
      tabRefs.current[nextIdx]?.focus();
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      borderBottom: '1px solid var(--border-default)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), items.map((it, idx) => {
    const on = it.value === active;
    const tabId = it.tabId || `${prefix}-tab-${it.value}`;
    const panelId = it.panelId || `${prefix}-panel-${it.value}`;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      ref: el => {
        tabRefs.current[idx] = el;
      },
      type: "button",
      id: tabId,
      role: "tab",
      "aria-selected": on,
      "aria-controls": panelId,
      tabIndex: idx === focusableIndex ? 0 : -1,
      onClick: () => select(it.value),
      onKeyDown: e => onKeyDown(e, idx),
      style: {
        position: 'relative',
        border: 'none',
        background: 'none',
        padding: '0 0 12px',
        cursor: 'pointer',
        fontSize: 'var(--text-base)',
        fontWeight: on ? 'var(--weight-semibold)' : 'var(--weight-medium)',
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        transition: 'color var(--dur-fast) var(--ease-standard)'
      }
    }, it.label, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 2,
        background: 'var(--accent)',
        borderRadius: '2px 2px 0 0',
        opacity: on ? 1 : 0,
        transition: 'opacity var(--dur-fast) var(--ease-standard)'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Cart.jsx
try { (() => {
// Cart / checkout summary screen.
const {
  Button,
  Card,
  Icon,
  IconButton,
  Input,
  Badge
} = window.ApexPeptidesDesignSystem_a0ef02;
function Cart({
  items,
  onQty,
  onRemove,
  onBack
}) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 250 || subtotal === 0 ? 0 : 18;
  const total = subtotal + shipping;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '36px 32px 72px'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-m)',
      fontWeight: 500,
      color: 'var(--ink-900)',
      margin: '0 0 28px'
    }
  }, "Your cart"), items.length === 0 ? /*#__PURE__*/React.createElement(Card, {
    style: {
      textAlign: 'center',
      padding: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-bag",
    size: 32,
    color: "var(--text-faint)"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '14px 0 18px',
      color: 'var(--text-muted)'
    }
  }, "Your cart is empty."), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    onClick: onBack
  }, "Browse the catalog")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 32,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, items.map(i => /*#__PURE__*/React.createElement(Card, {
    key: i.id,
    padding: "sm",
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 84,
      height: 84,
      flexShrink: 0,
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(window.Vial, {
    tone: i.tone,
    label: i.name,
    size: 84
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, i.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, i.subtitle, " \xB7 ", i.mg), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-sm)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Decrease",
    size: "sm",
    variant: "ghost",
    onClick: () => onQty(i.id, -1)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      textAlign: 'center',
      fontFamily: 'var(--font-mono)',
      fontSize: 13
    }
  }, i.qty), /*#__PURE__*/React.createElement(IconButton, {
    label: "Increase",
    size: "sm",
    variant: "ghost",
    onClick: () => onQty(i.id, 1)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRemove(i.id),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--text-faint)',
      fontSize: 'var(--text-sm)'
    }
  }, "Remove"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 'var(--text-lg)',
      color: 'var(--text-strong)'
    }
  }, "$", i.price * i.qty)))), /*#__PURE__*/React.createElement(Card, {
    style: {
      position: 'sticky',
      top: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20,
      fontWeight: 500,
      color: 'var(--text-strong)',
      marginBottom: 16
    }
  }, "Summary"), [['Subtotal', `$${subtotal}`], ['Shipping', shipping === 0 ? 'Complimentary' : `$${shipping}`]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-body)',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", null, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, v))), shipping === 0 && subtotal > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12
  }), " Cold-chain shipping included")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      paddingTop: 14,
      borderTop: '1px solid var(--border-hairline)',
      fontWeight: 600,
      fontSize: 'var(--text-lg)',
      color: 'var(--text-strong)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, "$", total)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Discount code",
    suffix: /*#__PURE__*/React.createElement("button", {
      style: {
        border: 'none',
        background: 'none',
        color: 'var(--moss-600)',
        fontWeight: 600,
        cursor: 'pointer',
        fontSize: 13
      }
    }, "Apply")
  })), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "solid",
    fullWidth: true,
    style: {
      marginTop: 16
    },
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 17,
      color: "#fff"
    })
  }, "Checkout"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      marginTop: 12,
      fontSize: 'var(--text-xs)',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 12
  }), " Secure checkout \xB7 For research use only"))));
}
Object.assign(window, {
  Cart
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Cart.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Chrome.jsx
try { (() => {
// Storefront shared chrome: top announcement bar, header nav, footer.
const {
  IconButton,
  Icon,
  Button,
  Badge
} = window.ApexPeptidesDesignSystem_a0ef02;
function Announce() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--ink-900)',
      color: 'var(--bone-100)',
      textAlign: 'center',
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      padding: '9px 16px',
      fontWeight: 600
    }
  }, "Third-party tested \xB7 Certificate of analysis with every order \xB7 Complimentary cold-chain shipping over $250");
}
function Header({
  onNav,
  cartCount = 0,
  active = 'home'
}) {
  const links = [['Catalog', 'catalog'], ['Protocols', 'protocols'], ['Testing', 'testing'], ['Journal', 'journal']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(245,242,234,0.86)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 32px',
      height: 68,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#home",
    onClick: e => {
      e.preventDefault();
      onNav('home');
    },
    style: {
      cursor: 'pointer',
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 22,
      letterSpacing: '-0.01em',
      color: 'var(--ink-900)',
      textDecoration: 'none'
    }
  }, "Apex", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--moss-500)'
    }
  }, "\xB7"), "Peptides"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 30
    }
  }, links.map(([label, key]) => /*#__PURE__*/React.createElement("a", {
    key: key,
    href: `#${key}`,
    "aria-current": active === key ? 'page' : undefined,
    onClick: e => {
      e.preventDefault();
      onNav(key);
    },
    style: {
      cursor: 'pointer',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      color: active === key ? 'var(--text-strong)' : 'var(--text-muted)',
      textDecoration: 'none'
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Search",
    variant: "ghost"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 19
  })), /*#__PURE__*/React.createElement(IconButton, {
    label: "Account",
    variant: "ghost"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 19
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Cart",
    variant: "ghost",
    onClick: () => onNav('cart')
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-bag",
    size: 19
  })), cartCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      right: 2,
      minWidth: 16,
      height: 16,
      padding: '0 4px',
      borderRadius: 8,
      background: 'var(--moss-500)',
      color: '#fff',
      fontSize: 10,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, cartCount)))));
}
function Footer() {
  const cols = [['Shop', ['Catalog', 'Best sellers', 'New arrivals', 'Bundles']], ['Learn', ['Protocols', 'Testing standards', 'Journal', 'FAQ']], ['Company', ['About', 'Sourcing', 'Contact', 'Wholesale']]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ink-900)',
      color: 'var(--bone-200)',
      padding: '56px 32px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr repeat(3, 1fr)',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 22,
      color: 'var(--bone-50)'
    }
  }, "Apex", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--moss-400)'
    }
  }, "\xB7"), "Peptides"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 12,
      fontSize: 'var(--text-sm)',
      lineHeight: 1.6,
      color: 'var(--bone-300)',
      maxWidth: 260
    }
  }, "Research-grade peptides, sourced and verified to a standard we'd stake our name on.")), cols.map(([title, items]) => /*#__PURE__*/React.createElement("div", {
    key: title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      color: 'var(--bone-400)',
      marginBottom: 14
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--bone-200)',
      textDecoration: 'none',
      cursor: 'pointer'
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '40px auto 0',
      paddingTop: 20,
      borderTop: '1px solid var(--border-on-dark)',
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 'var(--text-xs)',
      color: 'var(--bone-400)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Apex Peptides. For laboratory research use only."), /*#__PURE__*/React.createElement("span", null, "Privacy \xB7 Terms \xB7 Compliance")));
}
Object.assign(window, {
  Announce,
  Header,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Home.jsx
try { (() => {
// Home / landing screen.
const {
  Button,
  Badge,
  Card,
  Icon,
  Tag
} = window.ApexPeptidesDesignSystem_a0ef02;
function ProductTile({
  p,
  onOpen,
  onAdd
}) {
  return /*#__PURE__*/React.createElement(Card, {
    as: "article",
    padding: "none",
    interactive: true,
    className: "apx-product-tile",
    style: {
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("style", null, `.apx-product-tile-link::after{content:'';position:absolute;inset:0;z-index:1}.apx-product-tile-link:focus-visible{outline:2px solid var(--moss-500);outline-offset:2px;border-radius:var(--radius-xs)}`), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(window.Vial, {
    tone: p.tone,
    label: p.name
  }), p.best && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      left: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brass",
    variant: "solid"
  }, "Best seller"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 19,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: `#product-${p.id}`,
    className: "apx-product-tile-link",
    onClick: e => {
      e.preventDefault();
      onOpen?.(p);
    },
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, p.name)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-faint)'
    }
  }, p.mg)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, p.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield-check",
    size: 14,
    color: "var(--moss-500)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, p.purity, " purity")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-lg)',
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, "$", p.price), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline",
    style: {
      position: 'relative',
      zIndex: 2
    },
    onClick: e => {
      e.stopPropagation();
      onAdd(p);
    }
  }, "Add"))));
}
function Home({
  onOpen,
  onAdd
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 32px 56px',
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Third-party tested"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "USA compounded")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-xl)',
      lineHeight: 1.04,
      letterSpacing: '-0.02em',
      fontWeight: 500,
      color: 'var(--ink-900)',
      margin: 0
    }
  }, "Precision in", /*#__PURE__*/React.createElement("br", null), "every peptide."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 20,
      fontSize: 'var(--text-lg)',
      lineHeight: 1.6,
      color: 'var(--text-body)',
      maxWidth: 440
    }
  }, "Research-grade compounds for those who don't compromise. Sourced, tested, and documented \u2014 with a certificate of analysis in every shipment."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "solid",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 17,
      color: "#fff"
    })
  }, "Shop catalog"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "ghost"
  }, "View testing standards"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Card, {
    padding: "none",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(window.Vial, {
    tone: "moss",
    label: "APEX \xB7 BPC-157",
    size: 260
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      borderTop: '1px solid var(--border-hairline)',
      borderBottom: '1px solid var(--border-hairline)',
      background: 'var(--surface-raised)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '22px 32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 24
    }
  }, [['flask-conical', '99%+ purity', 'Verified by mass spec'], ['shield-check', 'COA included', 'Every batch, every order'], ['truck', 'Cold-chain shipping', 'Temperature-controlled'], ['award', 'Sourced to standard', 'Audited suppliers']].map(([ic, t, s]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 22,
    color: "var(--moss-500)"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, s)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '56px 32px 72px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      color: 'var(--text-faint)',
      marginBottom: 6
    }
  }, "The catalog"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-m)',
      fontWeight: 500,
      color: 'var(--ink-900)',
      margin: 0
    }
  }, "Curated compounds")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    selected: true
  }, "All"), /*#__PURE__*/React.createElement(Tag, null, "Recovery"), /*#__PURE__*/React.createElement(Tag, null, "Longevity"), /*#__PURE__*/React.createElement(Tag, null, "Cognitive"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 22
    }
  }, window.PRODUCTS.map(p => /*#__PURE__*/React.createElement(ProductTile, {
    key: p.id,
    p: p,
    onOpen: onOpen,
    onAdd: onAdd
  })))));
}
Object.assign(window, {
  Home,
  ProductTile
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Product.jsx
try { (() => {
// Product detail screen.
const {
  Button,
  Badge,
  Card,
  Icon,
  Tabs,
  Tooltip,
  IconButton
} = window.ApexPeptidesDesignSystem_a0ef02;
function Product({
  p,
  onBack,
  onAdd
}) {
  const [tab, setTab] = React.useState('desc');
  const [qty, setQty] = React.useState(1);
  const [sub, setSub] = React.useState(false);
  if (!p) return null;
  const tabBody = {
    desc: 'A stable, lyophilized preparation supplied in a sealed vial. Reconstitute with bacteriostatic water. Store below −20°C for long-term stability. Handling instructions and safety data ship with every order.',
    coa: 'Each batch is assayed by an independent laboratory. HPLC purity and ESI mass-spectrometry results are published to your account and included on the printed certificate in the box.',
    research: 'A curated bibliography of peer-reviewed literature accompanies this compound. References are provided for informational purposes and laboratory research use only.'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '28px 32px 72px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      marginBottom: 22,
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), " Back to catalog"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "none",
    style: {
      overflow: 'hidden',
      position: 'sticky',
      top: 88
    }
  }, /*#__PURE__*/React.createElement(window.Vial, {
    tone: p.tone,
    label: `APEX · ${p.name}`,
    size: 320
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 14
    }
  }, p.best && /*#__PURE__*/React.createElement(Badge, {
    tone: "brass",
    variant: "solid"
  }, "Best seller"), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Third-party tested")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-m)',
      fontWeight: 500,
      letterSpacing: '-0.01em',
      color: 'var(--ink-900)',
      margin: 0
    }
  }, p.name), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 6,
      fontSize: 'var(--text-lg)',
      color: 'var(--text-muted)'
    }
  }, p.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      marginTop: 20,
      padding: '16px 0',
      borderTop: '1px solid var(--border-hairline)',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, [['Purity', p.purity], ['Net weight', p.mg], ['Form', 'Lyophilized']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      color: 'var(--text-faint)'
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-base)',
      fontWeight: 500,
      color: 'var(--text-strong)',
      marginTop: 3
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 34,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, "$", sub ? Math.round(p.price * 0.85) : p.price), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-base)',
      color: 'var(--text-faint)',
      textDecoration: 'line-through'
    }
  }, "$", p.price), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Purity verified by independent HPLC + mass spec",
    side: "top"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 16,
    color: "var(--text-faint)"
  })))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 18,
      padding: '12px 14px',
      border: `1px solid ${sub ? 'var(--moss-400)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-md)',
      background: sub ? 'var(--moss-100)' : 'var(--surface-card)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: sub,
    onChange: e => setSub(e.target.checked),
    style: {
      accentColor: 'var(--moss-500)',
      width: 16,
      height: 16
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("strong", null, "Subscribe & save 15%"), " \u2014 auto-refill every 60 days, cancel anytime")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 20,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-sm)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Decrease",
    variant: "ghost",
    onClick: () => setQty(q => Math.max(1, q - 1))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      textAlign: 'center',
      fontWeight: 600,
      fontFamily: 'var(--font-mono)'
    }
  }, qty), /*#__PURE__*/React.createElement(IconButton, {
    label: "Increase",
    variant: "ghost",
    onClick: () => setQty(q => q + 1)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 16
  }))), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "solid",
    fullWidth: true,
    onClick: () => onAdd(p, qty),
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "shopping-bag",
      size: 17,
      color: "#fff"
    })
  }, "Add to cart")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    idPrefix: "storefront-product-tabs",
    items: [{
      value: 'desc',
      label: 'Description'
    }, {
      value: 'coa',
      label: 'Certificate of Analysis'
    }, {
      value: 'research',
      label: 'Research'
    }],
    value: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    role: "tabpanel",
    id: `storefront-product-tabs-panel-${tab}`,
    "aria-labelledby": `storefront-product-tabs-tab-${tab}`,
    tabIndex: 0,
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-base)',
      lineHeight: 1.7,
      color: 'var(--text-body)'
    }
  }, tabBody[tab]))))));
}
Object.assign(window, {
  Product
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Product.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/data.jsx
try { (() => {
// Shared catalog data + a reusable "vial" product visual (styled placeholder,
// not a generated image).
const PRODUCTS = [{
  id: 'bpc-157',
  name: 'BPC-157',
  subtitle: 'Body Protection Compound',
  mg: '5 mg',
  price: 68,
  purity: '99.2%',
  tone: 'moss',
  tags: ['Recovery', 'Research'],
  best: true
}, {
  id: 'tb-500',
  name: 'TB-500',
  subtitle: 'Thymosin Beta-4 fragment',
  mg: '5 mg',
  price: 92,
  purity: '98.9%',
  tone: 'ink',
  tags: ['Recovery']
}, {
  id: 'ghk-cu',
  name: 'GHK-Cu',
  subtitle: 'Copper tripeptide',
  mg: '50 mg',
  price: 74,
  purity: '99.0%',
  tone: 'brass',
  tags: ['Longevity']
}, {
  id: 'epithalon',
  name: 'Epithalon',
  subtitle: 'Telomerase tetrapeptide',
  mg: '10 mg',
  price: 58,
  purity: '98.7%',
  tone: 'moss',
  tags: ['Longevity']
}, {
  id: 'semax',
  name: 'Semax',
  subtitle: 'Heptapeptide',
  mg: '30 mg',
  price: 84,
  purity: '99.1%',
  tone: 'ink',
  tags: ['Cognitive']
}, {
  id: 'mots-c',
  name: 'MOTS-c',
  subtitle: 'Mitochondrial peptide',
  mg: '10 mg',
  price: 96,
  purity: '98.5%',
  tone: 'brass',
  tags: ['Metabolic'],
  best: true
}];
function Vial({
  tone = 'moss',
  size = 168,
  label
}) {
  const caps = {
    moss: 'var(--moss-500)',
    ink: 'var(--ink-800)',
    brass: 'var(--brass-500)'
  };
  const cap = caps[tone] || caps.moss;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '1 / 1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(120% 100% at 50% 0%, var(--bone-50), var(--bone-200))'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size * 0.34,
      height: size * 0.72,
      background: 'linear-gradient(100deg, rgba(255,255,255,0.9), rgba(255,255,255,0.4))',
      border: '1px solid var(--border-default)',
      borderRadius: '5px 5px 7px 7px',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '16%',
      background: cap,
      borderRadius: '5px 5px 2px 2px',
      margin: '-1px -1px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      writingMode: 'vertical-rl',
      transform: 'rotate(180deg)',
      fontFamily: 'var(--font-mono)',
      fontSize: 9,
      letterSpacing: '0.14em',
      color: 'var(--text-muted)',
      textTransform: 'uppercase'
    }
  }, label))));
}
Object.assign(window, {
  PRODUCTS,
  Vial
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/data.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.AnnounceBar = __ds_scope.AnnounceBar;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
