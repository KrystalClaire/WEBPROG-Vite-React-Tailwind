import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { initialFriendIds, people } from './data/people'
import { initialThreads } from './data/threads'
import { initialUser } from './data/user'
import FriendProfile from './pages/FriendProfile'
import Home from './pages/Home'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Messages from './pages/Messages'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

const pagesWithNavbar = ['home', 'messages', 'profile', 'friend', 'settings']

export default function App() {
  // Which "page" is showing (simple state-based routing – no router library needed)
  const [route, setRoute] = useState({ name: 'landing', params: {} })

  // State shared by several pages lives here (lifting state up)
  const [theme, setTheme] = useState('light') // 'light' | 'dark' | 'system'
  const [user, setUser] = useState(initialUser)
  const [friendIds, setFriendIds] = useState(initialFriendIds)
  const [threads, setThreads] = useState(initialThreads)

  const navigate = (name, params = {}) => {
    setRoute({ name, params })
    window.scrollTo(0, 0)
  }

  // Apply the theme by toggling the `dark` class on <html>
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () =>
      document.documentElement.classList.toggle('dark', theme === 'dark' || (theme === 'system' && media.matches))
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme])

  // ----- friends -----
  const addFriend = (id) => setFriendIds((ids) => (ids.includes(id) ? ids : [...ids, id]))
  const toggleFriend = (id) =>
    setFriendIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  // ----- messages -----
  const sendMessage = (threadId, text) => {
    const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    setThreads((all) =>
      all.map((t) =>
        t.id === threadId
          ? { ...t, time: 'Now', unread: false, messages: [...t.messages, { id: Date.now(), from: 'me', text, time }] }
          : t,
      ),
    )
  }
  const markRead = (threadId) =>
    setThreads((all) => all.map((t) => (t.id === threadId ? { ...t, unread: false } : t)))

  const messagePerson = (person) => {
    let thread = threads.find((t) => t.personId === person.id)
    if (!thread) {
      thread = {
        id: `thread-${person.id}`,
        personId: person.id,
        name: person.name,
        photo: person.photo,
        online: person.status === 'active',
        time: 'New',
        unread: false,
        messages: [],
      }
      setThreads((all) => [thread, ...all])
    }
    navigate('messages', { threadId: thread.id })
  }

  const openPerson = (personId) => navigate('friend', { personId })

  const renderPage = () => {
    switch (route.name) {
      case 'landing':
        return <Landing onGetStarted={() => navigate('login')} />
      case 'login':
        return <Login onBack={() => navigate('landing')} onSuccess={() => navigate('home')} />
      case 'home':
        return (
          <Home
            user={user}
            people={people}
            friendIds={friendIds}
            onAddFriend={addFriend}
            onOpenPerson={openPerson}
            onOpenProfile={() => navigate('profile')}
          />
        )
      case 'messages':
        return (
          <Messages
            threads={threads}
            initialThreadId={route.params.threadId}
            onSend={sendMessage}
            onRead={markRead}
            onOpenPerson={openPerson}
          />
        )
      case 'profile':
        return <Profile user={user} onUpdateUser={setUser} onBack={() => navigate('home')} />
      case 'friend': {
        const person = people.find((p) => p.id === route.params.personId)
        return (
          <FriendProfile
            person={person}
            isFriend={friendIds.includes(route.params.personId)}
            onToggleFriend={toggleFriend}
            onMessage={messagePerson}
            onBack={() => navigate('home')}
          />
        )
      }
      case 'settings':
        return (
          <Settings
            user={user}
            theme={theme}
            onThemeChange={setTheme}
            onLogout={() => navigate('login')}
            onBack={() => navigate('home')}
          />
        )
      default:
        return null
    }
  }

  return (
    <>
      {pagesWithNavbar.includes(route.name) && (
        <Navbar current={route.name === 'friend' ? 'home' : route.name} onNavigate={(name) => navigate(name)} />
      )}
      {renderPage()}
    </>
  )
}
