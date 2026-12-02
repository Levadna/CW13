const API_URL = 'https://dummyjson.com/recipes'
const LIST_FIELDS = 'name,image,cuisine,difficulty,rating,prepTimeMinutes,cookTimeMinutes'

async function request(url) {
    let response

    try {
        response = await fetch(url)
    } catch {
        throw new Error('Не вдалося зʼєднатися з сервером. Перевірте інтернет.')
    }

    if (response.status === 404) {
        throw new Error('Рецепт не знайдено.')
    }
    if (!response.ok) {
        throw new Error('Не вдалося завантажити дані.')
    }
    return response.json()
}

export function getRecipes() {
  return request(`${API_URL}?limit=0&select=${LIST_FIELDS}`)
}

export function getRecipeById(id) {
    return request(`${API_URL}/${id}`)
}