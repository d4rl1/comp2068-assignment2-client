export default function Register() {
    return (
        <main>
            <h1>Register</h1>
            <form>
                <fieldset>
                    <label>Username:</label>
                    <input name="username" />
                </fieldset>
                <fieldset>
                    <label>Password:</label>
                    <input name="password" type="password" />
                </fieldset>
                <fieldset>
                    <label>Confirm Password:</label>
                    <input name="confirm" type="password" />
                </fieldset>
                <button>Register</button>
            </form>
        </main>
    )
}