import { useState } from 'react'
import Container from '../components/Container'
import FilterTabs from '../components/FilterTabs'
import PersonBubble from '../components/PersonBubble'
import PersonCard from '../components/PersonCard'
import SearchBar from '../components/SearchBar'

const filterOptions = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'offline', label: 'Offline' },
]

export default function Home({ user, people, friendIds, onAddFriend, onOpenPerson, onOpenProfile }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const needle = query.trim().toLowerCase()
  const matches = (person) =>
    (filter === 'all' || person.status === filter) &&
    (person.name.toLowerCase().includes(needle) || person.section.toLowerCase().includes(needle))

  const friends = people.filter((p) => friendIds.includes(p.id))
  const suggested = people.filter((p) => !friendIds.includes(p.id))
  const visibleSuggested = suggested.filter(matches)
  const visibleFriends = friends.filter(matches)

  return (
    <main className="min-h-[calc(100vh_-_120px)] bg-page pb-16 pt-7 sm:min-h-[calc(100vh_-_82px)] sm:pt-[42px]">
      <Container>
        <h1 className="sr-only">Study Buddy home</h1>

        {/* Quick-access strip */}
        <section aria-label="Quick access" className="mb-8 flex gap-6 overflow-x-auto px-2 pb-3 pt-4 sm:gap-9">
          <PersonBubble photo={user.photo} label="Me" onClick={onOpenProfile} />
          {friends.map((friend) => (
            <PersonBubble
              key={friend.id}
              photo={friend.photo}
              label={friend.name.split(' ')[0]}
              onClick={() => onOpenPerson(friend.id)}
            />
          ))}
        </section>

        {/* Search + filter */}
        <section aria-label="Find study buddies" className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SearchBar
            id="people-search"
            value={query}
            onChange={setQuery}
            placeholder="Search by name or section"
            className="md:w-[380px]"
          />
          <FilterTabs label="Filter by status" options={filterOptions} value={filter} onChange={setFilter} />
        </section>

        <section aria-labelledby="suggested-title" className="mb-12">
          <h2 id="suggested-title" className="mb-4 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold tracking-tight">
            People you may know <span className="text-base font-normal text-muted">({visibleSuggested.length})</span>
          </h2>
          {visibleSuggested.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleSuggested.map((person) => (
                <PersonCard key={person.id} person={person} onOpen={onOpenPerson} onAdd={onAddFriend} />
              ))}
            </div>
          ) : (
            <p className="text-muted">No suggestions match your search.</p>
          )}
        </section>

        <section aria-labelledby="friends-title">
          <h2 id="friends-title" className="mb-4 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold tracking-tight">
            Friends <span className="text-base font-normal text-muted">({visibleFriends.length})</span>
          </h2>
          {visibleFriends.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleFriends.map((person) => (
                <PersonCard key={person.id} person={person} onOpen={onOpenPerson} />
              ))}
            </div>
          ) : (
            <p className="text-muted">No friends match your search.</p>
          )}
        </section>
      </Container>
    </main>
  )
}
