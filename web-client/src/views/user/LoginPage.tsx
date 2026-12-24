import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { NavBar } from "../shared/NavBar";
import "../styles/LoginPage.css";
import campusImg from "../../assets/campus.png";

// The backend starts the Penn State sign-in so that secrets never reach the browser.
const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ""; // placeholder
const GUEST_PLAY_MIN_AGE = 13; // guests below this age can browse hunts but cannot start them
const MAX_PLAUSIBLE_AGE = 120;

/**
 * Returns the age in whole years for a "YYYY-MM-DD" date of birth,
 * or null if the date is missing, invalid, or in the future.
 */
function calculateAge(birthDateText: string, today: Date = new Date()): number | null {
  const [year, month, day] = birthDateText.split("-").map(Number);
  if (!year || !month || !day) return null;

  const birthDate = new Date(year, month - 1, day);
  if (Number.isNaN(birthDate.getTime()) || birthDate > today) return null;

  let age = today.getFullYear() - year;
  const hadBirthdayThisYear =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);
  if (!hadBirthdayThisYear) age -= 1;
  return age;
}

export function LoginPage() {
  const navigate = useNavigate();

  const [showAgeStep, setShowAgeStep] = useState<boolean>(false);
  const [birthDate, setBirthDate] = useState<string>("");
  const [ageError, setAgeError] = useState<string>("");
  const [isUnderAge, setIsUnderAge] = useState<boolean>(false);

  // Latest date the date picker allows (today, in the user's time zone).
  const todayText = new Date().toLocaleDateString("en-CA");

  function handlePennStateLogin() {
    // TODO: swap for PennStateAuthService.redirectToLogin() once the service exists.
    window.location.assign(`${API_BASE_URL}/auth/penn-state/login`);
  }

  function continueAsGuest(canStartHunts: boolean) {
    // TODO: replace with useAuth().continueAsGuest({ canStartHunts }). It must ask the
    // backend for a guest session that carries this flag and store it in AuthContext,
    // because the Start button, the play route, and the backend all have to enforce it.
    // Route state is only a stand-in and does not enforce anything.
    navigate("/dashboard", { state: { guestCanStartHunts: canStartHunts } });
  }

  function handleAgeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const age = calculateAge(birthDate);
    // The birth date is only used for this check, so it is cleared right away and never stored.
    setBirthDate("");

    if (age === null || age > MAX_PLAUSIBLE_AGE) {
      setAgeError("Enter a valid date of birth.");
      return;
    }

    setAgeError("");
    if (age < GUEST_PLAY_MIN_AGE) {
      setIsUnderAge(true);
      return;
    }
    continueAsGuest(true);
  }

  function handleBack() {
    setShowAgeStep(false);
    setIsUnderAge(false);
    setBirthDate("");
    setAgeError("");
  }

  return (
    <div className="login-page">
      <NavBar />

      <main
        className="login-hero"
        style={{ backgroundImage: `url(${campusImg})` }}
      >
        <div className="login-overlay" />

        <div className="login-content">
          <h1 className="login-title">Behrend Scavenger Hunt</h1>

          <section className="login-card">
            {!showAgeStep ? (
              <div className="login-options">
                <button type="button" className="btn-psu" onClick={handlePennStateLogin}>
                  Log in with Penn State
                </button>

                <div className="login-divider" role="separator">
                  <span>or</span>
                </div>

                <button type="button" className="btn-guest" onClick={() => setShowAgeStep(true)}>
                  Continue as Guest
                </button>

                <p className="login-help">
                  Penn State students and faculty sign in with their Penn State account.
                  Everyone else can continue as a guest.
                </p>
              </div>
            ) : (
              <form className="login-form" onSubmit={handleAgeSubmit} noValidate>
                <h2 className="card-heading">Before you continue</h2>
                <p className="card-text">
                  We ask for your date of birth to follow children&apos;s privacy rules.
                  We don&apos;t save it.
                </p>

                {isUnderAge ? (
                  <div className="age-notice" role="status">
                    <p>
                      You can browse hunts as a guest, but you can&apos;t start a hunt
                      without a parent&apos;s permission.
                    </p>
                    <button
                      type="button"
                      className="btn-psu"
                      onClick={() => continueAsGuest(false)}
                    >
                      Continue and browse hunts
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="form-group">
                      <label htmlFor="birthDate" className="form-label">Date of birth</label>
                      <input
                        id="birthDate"
                        type="date"
                        className="form-input"
                        value={birthDate}
                        max={todayText}
                        onChange={(e) => setBirthDate(e.target.value)}
                        aria-invalid={ageError !== ""}
                        aria-describedby={ageError ? "birthDateError" : undefined}
                      />
                      {ageError && (
                        <p id="birthDateError" className="form-error" role="alert">
                          {ageError}
                        </p>
                      )}
                    </div>

                    <button type="submit" className="btn-psu">
                      Continue as Guest
                    </button>
                  </>
                )}

                <button type="button" className="link-back" onClick={handleBack}>
                  Back to log in
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;