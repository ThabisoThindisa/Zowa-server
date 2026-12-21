import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import { Eyebrow } from "../components/PageHero.jsx";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const credentials = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`${apiUrl}/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "We couldn't complete your request. Please try again.");
        return;
      }

      window.localStorage.setItem("zowa-token", result.token);
      window.localStorage.setItem("zowa-user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("zowa-auth-change"));
      navigate("/profile");
    } catch {
      setError("We couldn't connect to the server. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="auth-page" >
      <div className="auth-image" aria-hidden="true">
        <div className="auth-image-copy">
          <span>BUILT ON TRUST. BUILT TO LAST.</span>
          <p>Good work starts</p>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-card">
          <Eyebrow>{isRegister ? "JOIN ZOWA" : "WELCOME BACK"}</Eyebrow>
          <h1>{isRegister ? "Create your account." : "Good to see you."}</h1>
          <p className="auth-intro">
            {isRegister
              ? "Create an account to stay connected with the Zowa team."
              : "Sign in to your Zowa account to continue."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <>
              <label>
                First name
                <input
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  maxLength="100"
                  placeholder="Your first name"
                  required
                />
              </label>
              <label>
                Last name
                <input
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  maxLength="100"
                  placeholder="Your last name"
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  maxLength="20"
                  placeholder="Your phone number"
                />
              </label>
              </>
            )}
            <label>
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                maxLength="254"
                placeholder="you@company.com"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                minLength={isRegister ? 8 : undefined}
                maxLength="72"
                placeholder={isRegister ? "At least 8 characters" : "Enter your password"}
                required
              />
            </label>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button className="button button--dark auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
              {!isSubmitting && <ArrowIcon />}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Zowa?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <Link className="auth-back-link" to="/">Back to home <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  );
}
