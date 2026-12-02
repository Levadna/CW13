// Українські назви для значень з API
export const MEAL_TYPES = [
  { value: 'breakfast', label: 'Сніданок' },
  { value: 'lunch', label: 'Обід' },
  { value: 'dinner', label: 'Вечеря' },
  { value: 'snack', label: 'Перекус' },
  { value: 'dessert', label: 'Десерт' },
  { value: 'appetizer', label: 'Закуска' },
  { value: 'side dish', label: 'Гарнір' },
  { value: 'beverage', label: 'Напої' },
]

const DIFFICULTY = { Easy: 'Легко', Medium: 'Середньо', Hard: 'Складно' }

export function difficultyLabel(value) {
  return DIFFICULTY[value] ?? value
}

export function mealTypeLabel(value) {
  const found = MEAL_TYPES.find((t) => t.value === value.toLowerCase())
  return found ? found.label : value
}