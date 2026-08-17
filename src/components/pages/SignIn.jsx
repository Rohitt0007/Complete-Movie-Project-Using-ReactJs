const SignIn = () => {
  return (
    <section className="signin-page">
      <div className="signin-bg-text">WELCOME</div>

      <div className="signin-card">
        <p className="signin-small">WELCOME BACK</p>

        <h1>
          Sign in &<span>continue watching.</span>
        </h1>

        <p className="signin-description">
          Sign in to explore your favorite movies and discover something new.
        </p>

        <form className="signin-form">
          <label htmlFor="email">Email</label>

          <input id="email" type="email" placeholder="Enter your email" />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
          />

          <button type="submit">Sign In</button>
        </form>

        <p className="signin-bottom">
          Don't have an account?
          <span> Create one</span>
        </p>
      </div>
    </section>
  );
};

export default SignIn;
