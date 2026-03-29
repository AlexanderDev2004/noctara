export type ProfileTabKey =
  | 'stories'
  | 'comments'
  | 'voice-horror'
  | 'spirit-sketch'

type ProfileTabsProps = {
  activeTab: ProfileTabKey
  onTabChange: (tab: ProfileTabKey) => void
}

const tabItems: Array<{ key: ProfileTabKey; label: string }> = [
  { key: 'stories', label: 'Stories' },
  { key: 'comments', label: 'Comments' },
  { key: 'voice-horror', label: 'Voice Horror' },
  { key: 'spirit-sketch', label: 'Spirit Sketch' },
]

export default function ProfileTabs({
  activeTab,
  onTabChange,
}: ProfileTabsProps) {
  return (
    <nav className="profile-tabs-row" aria-label="Profile sections">
      {tabItems.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onTabChange(tab.key)}
          className={`profile-tab-button ${activeTab === tab.key ? 'is-active' : ''}`}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
