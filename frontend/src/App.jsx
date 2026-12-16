import './App.css'
import {
  Show,
  SignInButton,
  SignUpButton,
  SignOutButton,
  UserButton
} from '@clerk/react'

function App() {
  return (
    <>
      <h1>Welcome to the app</h1>

      <Show when="signed-out">
        <SignInButton mode="modal">
          <button>Login</button>
        </SignInButton>

      </Show>

      <Show when="signed-in">
        <UserButton />
        <SignOutButton>
          <button>Sign Out</button>
        </SignOutButton>
      </Show>
    </>
  )
}

export default App