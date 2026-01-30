import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import API from "../api";

function GoogleAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const handleGoogleCallback = async () => {
      try {
        const code = searchParams.get("code");
        if (code) {
          const response = await API.post("/auth/google/callback", { code });
          const { token, user } = response.data;
          login(user, token);

          navigate("/");
        } else {
          throw new Error("No authorization code received");
        }
      } catch (error) {
        console.error("Google auth failed:", error);
        navigate("/login?error=google_auth_failed");
      }
    };

    handleGoogleCallback();
  }, [searchParams, navigate, login]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">
          Completing Google authentication...
        </p>
      </div>
    </div>
  );
}

export default GoogleAuthCallback;
