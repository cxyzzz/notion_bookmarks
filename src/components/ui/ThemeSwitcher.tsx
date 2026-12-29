"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { IconPalette } from "@tabler/icons-react"
import { useTheme } from "next-themes"
import { getAllThemes } from "@/themes/registry"

interface ThemeSwitcherProps {
  className?: string
}

export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const [mounted, setMounted] = React.useState(false)
  const [isOpen, setIsOpen] = React.useState(false)
  const { theme, setTheme } = useTheme()
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const themes = React.useMemo(() => getAllThemes(), [])

  // Esc 关闭下拉菜单并把焦点还给触发按钮
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // 处理点击外部关闭下拉菜单
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        buttonRef.current && 
        !dropdownRef.current.contains(event.target as Node) && 
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isOpen])

  // 确保在客户端渲染
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className={`theme-switcher relative ${className || ''}`}>
      <motion.button
        ref={buttonRef}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation()
          setIsOpen(!isOpen)
        }}
        className="theme-switcher-trigger flex min-h-11 min-w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
        aria-label="切换主题"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <IconPalette className="w-5 h-5" />
      </motion.button>

      {isOpen && (
        <div 
          ref={dropdownRef}
          role="menu"
          aria-label="主题列表"
          className="theme-switcher-menu absolute right-0 mt-2 w-48 py-2 bg-popover border rounded-lg shadow-lg z-[200]"
          onClick={(e) => e.stopPropagation()}
        >
          {themes.map(({ name, displayName }) => (
            <button
              key={name}
              type="button"
              role="menuitemradio"
              aria-checked={theme === name}
              className={`theme-switcher-option w-full text-left px-4 py-2 text-sm rounded-md transition-colors
                        ${theme === name
                          ? 'theme-switcher-option-active bg-primary/10 text-primary' 
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}
              onClick={() => {
                setTheme(name)
                setIsOpen(false)
              }}
            >
              {displayName}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
