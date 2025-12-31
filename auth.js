// Replace with your Supabase keys
const SUPABASE_URL = "YOUR_PROJECT_URL"; // from your Supabase project
const SUPABASE_ANON_KEY = "YOUR_ANON_KEY"; // from your Supabase project

// Initialize Supabase client
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const mainContainer = document.getElementById("main-container");
const headerTitle = document.getElementById("header-title");

// Render buttons immediately
renderMainButtons();

// Check if user is already logged in (persistent session)
supabase.auth.getSession().then(({ data }) => {
  if (data.session) {
    window.location.href = "profile-setup.html";
  }
});

// -----------------------------
// Render Main Buttons
// -----------------------------
function renderMainButtons() {
  mainContainer.innerHTML = `
    <div class="btn google-btn" id="google-btn">
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo">
      Sign In with Google
    </div>
    <div class="btn email-btn" id="email-btn">
      <img src="https://cdn-icons-png.flaticon.com/512/561/561127.png" alt="Email Logo">
      Sign Up with Email
    </div>
    <div class="btn login-btn" id="login-btn">
      Login
    </div>
    <div class="divider">or</div>
  `;

  document.getElementById("google-btn").addEventListener("click", googleSignIn);
  document.getElementById("email-btn").addEventListener("click", () => showAuthForm("Sign Up"));
  document.getElementById("login-btn").addEventListener("click", () => showAuthForm("Login"));
}

// -----------------------------
// Google Sign-In
// -----------------------------
async function googleSignIn() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin + "/profile-setup.html" }
  });
  if (error) alert(error.message);
}

// -----------------------------
// Email Sign-Up/Login Form
// -----------------------------
function showAuthForm(type) {
  headerTitle.textContent = type;
  mainContainer.innerHTML = `
    <button class="back-btn" id="back-btn">← Back</button>
    <form class="auth-form" id="auth-form">
      <input type="email" id="email" placeholder="Email" required>
      <input type="password" id="password" placeholder="Password" required>
      <button type="submit">${type}</button>
    </form>
  `;

  document.getElementById("back-btn").addEventListener("click", () => {
    headerTitle.textContent = "Welcome to Microswab 🎉🎉";
    renderMainButtons();
  });

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      let user;
      if (type === "Sign Up") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/profile-setup.html" }
        });
        if (error) throw error;
        user = data.user;
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        user = data.user;
      }

      // Insert or update user in 'users' table
      const { error: insertError } = await supabase.from('users').upsert({
        id: user.id,
        email: user.email
      });
      if (insertError) throw insertError;

      // Redirect to profile setup
      window.location.href = "profile-setup.html";
    } catch(err) {
      alert(err.message);
    }
  });
}