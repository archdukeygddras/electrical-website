// Shared Supabase Auth helpers for Ilerioluwa Electricals.
// Uses only the public URL and publishable key from window.SUPABASE_CONFIG.
(function (global) {
  let cachedClient = null;

  function getClient() {
    if (cachedClient) return cachedClient;
    const cfg = global.SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.publishableKey) {
      throw new Error("Supabase configuration is missing.");
    }
    if (!global.supabase || typeof global.supabase.createClient !== "function") {
      throw new Error("Supabase client library failed to load.");
    }
    cachedClient = global.supabase.createClient(cfg.url, cfg.publishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return cachedClient;
  }

  function getPageUrl(filename) {
    const loc = global.location;
    if (!loc || !/^https?:$/i.test(loc.protocol)) return filename;
    const dir = loc.pathname.replace(/[^/]*$/, "");
    return `${loc.origin}${dir}${filename}`;
  }

  function mapAuthError(error) {
    const raw = (error && (error.message || error.error_description)) || "";
    const msg = raw.toLowerCase();

    if (msg.includes("invalid login credentials")) {
      return "Invalid email or password. Please check your details and try again.";
    }
    if (msg.includes("email not confirmed")) {
      return "Please confirm your email address before logging in. Check your inbox or spam folder.";
    }
    if (msg.includes("user already registered") || msg.includes("already exists")) {
      return "An account with this email already exists. Try logging in instead.";
    }
    if (msg.includes("password should be at least") || msg.includes("weak password")) {
      return "Password must be at least 8 characters long.";
    }
    if (msg.includes("rate limit") || msg.includes("too many requests")) {
      return "Too many attempts right now. Please wait a moment and try again.";
    }
    if (msg.includes("expired") || msg.includes("invalid token")) {
      return "This link has expired or is invalid. Please request a new one.";
    }
    if (msg.includes("access_denied") || msg.includes("cancelled") || msg.includes("canceled")) {
      return "Google sign-in was cancelled. You can try again or use email and password.";
    }
    if (msg.includes("provider is not enabled") || msg.includes("unsupported provider")) {
      return "Google sign-in is not enabled in Supabase yet. Please enable the Google provider in your Supabase dashboard.";
    }
    if (msg.includes("network") || msg.includes("failed to fetch")) {
      return "Network error. Please check your internet connection and try again.";
    }
    return raw || "Something went wrong. Please try again.";
  }

  function getOAuthErrorFromUrl() {
    const loc = global.location;
    if (!loc) return "";
    const searchParams = new URLSearchParams(loc.search || "");
    const hashRaw = (loc.hash || "").replace(/^#/, "");
    const hashParams = new URLSearchParams(hashRaw);

    const errCode = searchParams.get("error") || hashParams.get("error") || "";
    const errDesc =
      searchParams.get("error_description") ||
      hashParams.get("error_description") ||
      "";
    if (!errCode && !errDesc) return "";
    return mapAuthError({ message: errDesc || errCode });
  }

  function syncLocalUser(user, profile) {
    if (!user || !user.email) return;
    const meta = user.user_metadata || {};
    const name =
      (profile && profile.full_name) ||
      meta.full_name ||
      meta.name ||
      user.email.split("@")[0];
    const phone = (profile && profile.phone) || meta.phone || "";

    if (typeof global.loginUser === "function") {
      global.loginUser(user.email, name, phone);
    } else {
      global.localStorage.setItem("userEmail", user.email);
      if (name) global.localStorage.setItem("userName", name);
      if (phone) global.localStorage.setItem("userPhone", phone);
      global.localStorage.setItem("lastActivityTime", Date.now().toString());
    }
  }

  function clearLocalUser() {
    global.localStorage.removeItem("userEmail");
    global.localStorage.removeItem("userName");
    global.localStorage.removeItem("userPhone");
    global.localStorage.removeItem("lastActivityTime");
    global.localStorage.removeItem("checkoutFullName");
    global.localStorage.removeItem("checkoutEmail");
    global.localStorage.removeItem("checkoutPhone");
  }

  async function getSession() {
    const client = getClient();
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session || null;
  }

  async function getProfile(userId) {
    const client = getClient();
    const { data, error } = await client
      .from("profiles")
      .select("id, full_name, phone, created_at, updated_at")
      .eq("id", userId)
      .maybeSingle();
    if (error) throw error;
    return data;
  }

  async function updateProfile(userId, updates) {
    const client = getClient();
    const payload = {
      id: userId,
      full_name: (updates.full_name || "").trim(),
      phone: (updates.phone || "").trim(),
    };
    const { data, error } = await client
      .from("profiles")
      .upsert(payload, { onConflict: "id" })
      .select("id, full_name, phone, created_at, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function signUp({ fullName, phone, email, password }) {
    const client = getClient();
    const { data, error } = await client.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: getPageUrl("login.html?confirmed=1"),
        data: {
          full_name: (fullName || "").trim(),
          phone: (phone || "").trim(),
        },
      },
    });
    if (error) throw error;
    return data;
  }

  async function signIn({ email, password }) {
    const client = getClient();
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw error;
    if (data && data.user) {
      let profile = null;
      try {
        profile = await getProfile(data.user.id);
      } catch (e) {}
      syncLocalUser(data.user, profile);
    }
    return data;
  }

  async function signInWithGoogle(nextPage = "account.html") {
    const client = getClient();
    const safeNext =
      nextPage && /^[a-z0-9\-_]+\.html$/i.test(nextPage)
        ? nextPage
        : "account.html";
    const { data, error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: getPageUrl(safeNext),
      },
    });
    if (error) throw error;
    return data;
  }

  async function resendConfirmation(email) {
    const client = getClient();
    const { data, error } = await client.auth.resend({
      type: "signup",
      email: email.trim(),
      options: {
        emailRedirectTo: getPageUrl("login.html?confirmed=1"),
      },
    });
    if (error) throw error;
    return data;
  }

  async function requestPasswordReset(email) {
    const client = getClient();
    const { data, error } = await client.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: getPageUrl("reset-password.html"),
      },
    );
    if (error) throw error;
    return data;
  }

  async function updatePassword(newPassword) {
    const client = getClient();
    const { data, error } = await client.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    try {
      const client = getClient();
      await client.auth.signOut();
    } catch (e) {}
    clearLocalUser();
  }

  async function requireAuth(redirectTo = "login.html") {
    const session = await getSession();
    if (!session || !session.user) {
      const current = global.location
        ? global.location.pathname.split("/").pop() || "account.html"
        : "account.html";
      const sep = redirectTo.includes("?") ? "&" : "?";
      global.location.href = `${redirectTo}${sep}next=${encodeURIComponent(current)}`;
      return null;
    }
    return session;
  }

  global.supabaseAuth = {
    getClient,
    getPageUrl,
    mapAuthError,
    getOAuthErrorFromUrl,
    syncLocalUser,
    clearLocalUser,
    getSession,
    getProfile,
    updateProfile,
    signUp,
    signIn,
    signInWithGoogle,
    resendConfirmation,
    requestPasswordReset,
    updatePassword,
    signOut,
    requireAuth,
  };
})(typeof window !== "undefined" ? window : globalThis);
