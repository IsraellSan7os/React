export function App() {
  return (
    <h1>Hello Word</h1>
  )
}

export function Name() {
  return (
    <form action="#">
      <label htmlFor="name">Nome</label>
      <input type="text" id="name" name="name" placeholder="Digit seu nome" />
    </form>
  )
}

export function Area() {
  return (
    <textarea rows={10} cols={20} name="" id=""></textarea>
  )
}