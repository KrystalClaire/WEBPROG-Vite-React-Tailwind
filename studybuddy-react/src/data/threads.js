// Conversations for the Messages page. `personId` links to people.js (null if not in it).
export const initialThreads = [
  {
    id: 'aki', personId: 'aki', name: 'Aki Cabreros', photo: '/images/aki.jpg', online: true, time: '3m', unread: true,
    messages: [
      { id: 1, from: 'them', text: 'Hey Krystal! Are you free to study together this afternoon?', time: '2:42 PM' },
      { id: 2, from: 'me', text: 'Hi Aki! Yes, I’m free after 4. Want to meet at the library?', time: '2:45 PM' },
      { id: 3, from: 'them', text: 'Perfect! I’ll bring my notes for our database quiz.', time: '2:48 PM' },
      { id: 4, from: 'me', text: 'Sounds good. I finished the practice questions too, so we can compare answers.', time: '2:51 PM' },
      { id: 5, from: 'them', text: 'Thank you also, Krystal!', time: '3:00 PM' },
    ],
  },
  { id: 'krisha', personId: 'krisha', name: 'Krisha Amoyo', photo: '/images/krisha.jpg', online: true, time: '1h', unread: false,
    messages: [{ id: 1, from: 'them', text: 'Of course! See you again next time 💜', time: '1:00 PM' }] },
  { id: 'aquira', personId: 'aquira', name: 'Aquira Murillo', photo: '/images/aquira.jpg', online: true, time: 'Yesterday', unread: false,
    messages: [{ id: 1, from: 'them', text: 'Yey! Tell me about it tomorrow!', time: 'Yesterday' }] },
  { id: 'sheena', personId: 'sheena', name: 'Sheena Solas', photo: '/images/sheena.jpg', online: false, time: '3d', unread: false,
    messages: [{ id: 1, from: 'them', text: 'Yes! I’m glad it makes sense now.', time: '3d ago' }] },
  { id: 'abby', personId: 'abby', name: 'Abby Patricio', photo: '/images/abby.jpg', online: false, time: '5d', unread: false,
    messages: [{ id: 1, from: 'them', text: 'Nice! Good luck finishing it!', time: '5d ago' }] },
  { id: 'casey', personId: 'casey', name: 'Casey Suaverdez', photo: '/images/casey.jpg', online: false, time: '5d', unread: false,
    messages: [{ id: 1, from: 'them', text: 'Thank you! That really helps.', time: '5d ago' }] },
  { id: 'trisha', personId: null, name: 'Trisha Ramos', photo: '/images/trisha.jpg', online: false, time: '5d', unread: false,
    messages: [{ id: 1, from: 'them', text: 'I’m on my way.', time: '5d ago' }] },
]
