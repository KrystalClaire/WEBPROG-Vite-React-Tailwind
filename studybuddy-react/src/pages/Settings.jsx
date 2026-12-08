import { useState } from 'react'
import AccordionItem from '../components/AccordionItem'
import BackLink from '../components/BackLink'
import Container from '../components/Container'
import LogoutModal from '../components/LogoutModal'
import SettingRow from '../components/SettingRow'
import { settingsSections } from '../data/settings'

export default function Settings({ user, theme, onThemeChange, onLogout, onBack }) {
  const [openId, setOpenId] = useState('account') // only one accordion open at a time
  const [language, setLanguage] = useState('English')
  const [logoutOpen, setLogoutOpen] = useState(false)

  const toggle = (id) => setOpenId((current) => (current === id ? null : id))

  // Radio sections read/write their value from different places
  const valueFor = (name) => (name === 'theme' ? theme : language)
  const changeFor = (name) => (name === 'theme' ? onThemeChange : setLanguage)

  return (
    <main className="min-h-[calc(100vh_-_120px)] bg-page pb-16 pt-7 sm:min-h-[calc(100vh_-_82px)] sm:pt-[42px]">
      <Container className="max-w-[960px]">
        <div className="mb-6 flex items-center gap-3">
          <BackLink onClick={onBack} />
          <h1 className="font-display text-[clamp(2.1rem,3vw,2.8rem)] font-semibold tracking-tight">Settings</h1>
        </div>

        <section className="mb-6 flex items-center gap-6 rounded-[20px] border border-line bg-card px-[26px] py-5">
          <img src={user.photo} alt={user.name} className="size-[82px] shrink-0 rounded-full border border-primary/35 object-cover" />
          <div className="min-w-0">
            <h2 className="mb-1 truncate font-display text-2xl font-medium">{user.name}</h2>
            <small className="break-all">{user.email}</small>
          </div>
        </section>

        <div>
          {settingsSections.map((section) => (
            <AccordionItem
              key={section.id}
              id={section.id}
              icon={section.icon}
              title={section.title}
              subtitle={section.id === 'language' ? language : section.subtitle}
              open={openId === section.id}
              onToggle={toggle}
            >
              {section.type === 'links' &&
                section.rows.map((row) => (
                  <SettingRow key={row.title} icon={row.icon} title={row.title} subtitle={row.subtitle}>
                    <span aria-hidden="true">›</span>
                  </SettingRow>
                ))}

              {section.type === 'radio' &&
                section.options.map((option) => (
                  <SettingRow key={option.value} as="label" icon={option.icon} title={option.title} subtitle={option.subtitle}>
                    <input
                      type="radio"
                      name={section.name}
                      value={option.value}
                      checked={valueFor(section.name) === option.value}
                      onChange={() => changeFor(section.name)(option.value)}
                      className="size-4 accent-primary"
                    />
                  </SettingRow>
                ))}
            </AccordionItem>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className="mt-3 min-h-[58px] w-full rounded-full border border-line bg-card font-display font-semibold text-ink transition-colors hover:bg-primary hover:text-white"
        >
          Log out
        </button>
      </Container>

      <LogoutModal open={logoutOpen} onCancel={() => setLogoutOpen(false)} onConfirm={onLogout} />
    </main>
  )
}
