// People shown on the Home page and the friend profile page.
// NOTE: `year`, `note`, `subjects` and `available` are placeholder values
// for everyone except Sheena (taken from the original friend-profile.html).
export const people = [
  { id: 'aira', name: 'Aira Coleta', section: 'DOMT 3-5', status: 'active', photo: '/images/aira.jpg', year: '3rd year', note: 'coffee first, then code', available: 'Weekday afternoons', subjects: ['DOMT', 'USERDES', 'WEBPROG'] },
  { id: 'jonemie', name: 'Jonemie Lorbes', section: 'DOMT 3-5', status: 'active', photo: '/images/jonemie.jpg', year: '3rd year', note: 'always down to review', available: 'Mon / Wed evenings', subjects: ['DOMT', 'DATAMA', 'INFOSEC'] },
  { id: 'lexlyn', name: 'Lexlyn Banzon', section: 'BSBA301', status: 'offline', photo: '/images/lexlyn.jpg', year: '3rd year', note: 'notes, tea, repeat', available: 'Weekends', subjects: ['MKTG', 'ACCTG', 'BUSLAW'] },
  { id: 'aki', name: 'Aki Cabreros', section: 'BMMA253', status: 'active', photo: '/images/aki.jpg', year: '2nd year', note: 'sketching between classes', available: 'Tue / Thu afternoons', subjects: ['DATAMA', 'USERDES', 'ANIM'] },
  { id: 'krisha', name: 'Krisha Amoyo', section: 'BSIT252', status: 'active', photo: '/images/krisha.jpg', year: '2nd year', note: 'debugging my life', available: 'Weekday mornings', subjects: ['PROGCON', 'INFOSEC', 'USERDES'] },
  { id: 'sheena', name: 'Sheena Solas', section: 'BSIT252', status: 'offline', photo: '/images/sheena.jpg', year: '2nd year', note: 'in love with little things', available: 'Fri afternoons', subjects: ['PROGCON', 'DISCRET', 'INFOSEC', 'USERDES'] },
  { id: 'aquira', name: 'Aquira Murillo', section: 'BSIT251', status: 'active', photo: '/images/aquira.jpg', year: '2nd year', note: 'one more chapter', available: 'Mon / Fri evenings', subjects: ['PROGCON', 'DISCRET', 'WEBPROG'] },
  { id: 'abby', name: 'Abby Patricio', section: 'BSBA301', status: 'offline', photo: '/images/abby.jpg', year: '3rd year', note: 'finish line in sight', available: 'Sat mornings', subjects: ['MKTG', 'HRM', 'BUSLAW'] },
  { id: 'casey', name: 'Casey Suaverdez', section: 'BSIT257', status: 'offline', photo: '/images/casey.jpg', year: '2nd year', note: 'lo-fi and flashcards', available: 'Wed afternoons', subjects: ['PROGCON', 'DATAMA', 'USERDES'] },
]

// Who starts out as a friend (the rest appear under "People you may know")
export const initialFriendIds = ['aki', 'krisha', 'sheena', 'aquira', 'abby', 'casey']
