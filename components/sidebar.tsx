'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, LayoutDashboard, Layout, Database, Settings, FileText, Lock, Zap, Eye, Github, BookOpen, Folder, HelpCircle, Menu, Sliders, Settings2, Globe } from 'lucide-react'

interface SidebarItem {
  icon: React.ReactNode
  label: string
  href?: string
  children?: SidebarItem[]
}

const sidebarItems: SidebarItem[] = [
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    label: 'Dashboard',
    href: '/dashboard',
  },
  {
    icon: <Layout className="w-5 h-5" />,
    label: 'Layouts',
    children: [
      { label: 'Stacked', href: '/layouts/stacked' },
      { label: 'Sidebar', href: '/layouts/sidebar' },
    ],
  },
  {
    icon: <Database className="w-5 h-5" />,
    label: 'CRUD',
    children: [
      { label: 'Products', href: '/crud/products' },
      { label: 'Users', href: '/crud/users' },
    ],
  },
  {
    icon: <Settings className="w-5 h-5" />,
    label: 'Settings',
    href: '/settings',
  },
  {
    icon: <FileText className="w-5 h-5" />,
    label: 'Pages',
    children: [
      { label: 'Pricing', href: '/pages/pricing' },
      { label: 'Maintenance', href: '/pages/maintenance' },
      { label: '404 not found', href: '/pages/not-found-demo' },
      { label: '500 server error', href: '/pages/server-error-demo' },
    ],
  },
  {
    icon: <Lock className="w-5 h-5" />,
    label: 'Authentication',
    children: [
      { label: 'Sign in', href: '/auth/sign-in' },
      { label: 'Sign up', href: '/auth/sign-up' },
      { label: 'Forgot password', href: '/auth/forgot-password' },
      { label: 'Reset password', href: '/auth/reset-password' },
      { label: 'Profile lock', href: '/auth/profile-lock' },
    ],
  },
  {
    icon: <Zap className="w-5 h-5" />,
    label: 'Playground',
    href: '/playground',
  },
  {
    icon: <Eye className="w-5 h-5" />,
    label: 'View Pro Version',
    href: '#',
  },
  {
    icon: <Github className="w-5 h-5" />,
    label: 'GitHub Repository',
    href: '#',
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    label: 'Flowbite Docs',
    href: '#',
  },
  {
    icon: <Folder className="w-5 h-5" />,
    label: 'Components',
    href: '#',
  },
  {
    icon: <HelpCircle className="w-5 h-5" />,
    label: 'Support',
    href: '#',
  },
]

export function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['']))
  const [isOpen, setIsOpen] = useState(true)

  const toggleExpand = (label: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(label)) {
      newExpanded.delete(label)
    } else {
      newExpanded.add(label)
    }
    setExpandedItems(newExpanded)
  }

  const SidebarItemComponent = ({ item, level = 0 }: { item: SidebarItem; level?: number }) => {
    const isExpanded = expandedItems.has(item.label)
    const hasChildren = item.children && item.children.length > 0

    const itemContent = (
      <>
        {level === 0 && item.icon}
        <span className="flex-1">{item.label}</span>
        {hasChildren && (
          <ChevronDown
            className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        )}
      </>
    )

    return (
      <div key={item.label}>
        {hasChildren ? (
          <button
            onClick={() => toggleExpand(item.label)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all ${
              level === 0 && item.label === 'Dashboard'
                ? 'bg-gray-700 text-white rounded-lg'
                : 'text-gray-300 hover:text-white'
            } ${level > 0 ? 'text-sm pl-12' : 'font-medium'}`}
          >
            {itemContent}
          </button>
        ) : item.href ? (
          <Link
            href={item.href}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all ${
              level === 0 && item.label === 'Dashboard'
                ? 'bg-gray-700 text-white rounded-lg'
                : 'text-gray-300 hover:text-white'
            } ${level > 0 ? 'text-sm pl-12' : 'font-medium'}`}
          >
            {itemContent}
          </Link>
        ) : (
          <div
            className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all ${
              level === 0 && item.label === 'Dashboard'
                ? 'bg-gray-700 text-white rounded-lg'
                : 'text-gray-300 hover:text-white'
            } ${level > 0 ? 'text-sm pl-12' : 'font-medium'}`}
          >
            {itemContent}
          </div>
        )}

        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {item.children.map((child) => (
              <SidebarItemComponent key={child.label} item={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 left-6 z-40 p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 w-64 h-[calc(100vh-64px)] bg-gray-800 border-r border-gray-700 overflow-y-auto transition-transform md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <SidebarItemComponent key={item.label} item={item} />
          ))}
        </div>

        {/* Footer Icons */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-4 p-4 border-t border-gray-700 bg-gray-800">
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <Sliders className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <Settings2 className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <Globe className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main content offset */}
      {isOpen && (
        <div className="hidden md:block w-64" />
      )}
    </>
  )
}
