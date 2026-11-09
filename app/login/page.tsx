export default function Login() {
    return (
        <main>
            <h1>Login</h1>
            <form>
                <fieldset>
                    <label>Username:</label>
                    <input name="username" />
                </fieldset>
                <fieldset>
                    <label>Password:</label>
                    <input name="password" type="password" />
                </fieldset>
                <button>Login</button>
            </form>
        </main>
    )
}