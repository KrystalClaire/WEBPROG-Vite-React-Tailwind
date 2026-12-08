// Weekly availability grid used on the Profile and Friend Profile pages.
// col = day (1 = Mon … 7 = Sun), row = start time slot (1–6), span = how many slots.
export const days = ['Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat', 'Sun']
export const dates = [5, 6, 7, 8, 9, 10, 11]
export const times = ['7am', '9am', '12pm', '3pm', '5pm', '9pm']

export const defaultSchedule = [
  { id: 'b1', col: 1, row: 1, span: 2 },
  { id: 'b2', col: 2, row: 2, span: 3 },
  { id: 'b3', col: 3, row: 1, span: 4 },
  { id: 'b4', col: 4, row: 3, span: 3 },
  { id: 'b5', col: 5, row: 4, span: 3 },
  { id: 'b6', col: 7, row: 2, span: 3 },
]
