# 📁 Web Programming  💻

## CloudFront CDN URL for live preview

https://d1diwekb1zbscv.cloudfront.net

## Hooks used and why

This app uses React hooks to manage UI state, derive filtered data, and persist everything across page reloads.

- `useLocalStorage(key, initialValue)` (custom hook)  
  Reads an initial value from `localStorage` on mount and writes back whenever the state changes.  
  **Used for:**  
  - `tasks` – the full task list persisted between reloads.  
  - `filter` – remembers the last selected view (`all | pending | completed`).  
  - `nextId` – a monotonic counter to assign IDs without reusing them after deletions. 

- `useState`  
  **Used for:** `showForm` (open/close the task form).  
  **Why:** Simple local UI state that does not need persistence or derivation.

- `useMemo`  
  **Used for:** `filteredTasks`, computed from `tasks` and `filter`; also useful for derived counts. 

**Notes:**  
- New tasks are created with `status: false` (Pending) by default.  
- `nextId` is stored in `localStorage` and only increments, ensuring stable, unique IDs across reloads and deletions.



## 👨‍💻 Autor

- **Nombre:** Josué Bautista
- **Curso:** Programación Web  
- **Institución:** [Universidad Rafael Landívar](https://principal.url.edu.gt/)  
