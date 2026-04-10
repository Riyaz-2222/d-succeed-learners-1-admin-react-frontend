import  React from 'react'
import Input from '../components/ui/Input';
import Button from '../components/ui/Buttons';
import { useNavigate } from "react-router-dom";
import dsucceedlearners1 from '../assets/dsucceedlearners-logo.png';
import { loginApi } from '../api/authApi';
import { useAuth } from '../context/AuthContext';

export default function  Login() 
{   
    
    const navigate = useNavigate();
    const [email, setEmail] = React.useState("");
    const[password, setPassword]= React.useState("");
    const[error, setError]= React.useState("");
    const[loading, setLoading]= React.useState(false);
    const {setAuth}= useAuth();

    const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await loginApi({ email, password });
      setAuth(data);
      navigate("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
 
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };


    return (
    
     <div className="min-h-screen bg-[#0b1929] flex items-center justify-center relative overflow-hidden">
        <BackgroundEffects/>
        <div className="relative z-10 w-[900px] max-w-[95vw] flex rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.06)]">
        <SignInPanel
          email={email}
          password={password}
          error={error}
          loading={loading}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onLogin={handleLogin}
          onKey={onKey}
        />
        </div>
        
        
     </div>

    )
}

function BackgroundEffects() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="fixed -top-24 -left-24 w-[600px] h-[600px] rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(15,90,160,0.18)_0%,transparent_70%)]" />
      <div className="fixed -bottom-36 -right-20 w-[600px] h-[600px] rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(10,60,110,0.22)_0%,transparent_70%)]" />
    </>
  );
}

interface SignInPanelProps {
  email: string;
  password: string;
  error: string;
  loading: boolean;
  onEmailChange: (v: string) => void;
  onPasswordChange: (v: string) => void;
  onLogin: () => void;
  onKey: (e: React.KeyboardEvent) => void;
}
 
function SignInPanel({ email, password, error, loading, onEmailChange, onPasswordChange, onLogin, onKey }: SignInPanelProps) {
  return (
    <div className="flex-1 bg-[#0f2035] px-12 py-14 flex flex-col justify-center border-r border-white/[0.06]">
      <Logo />
 
      <h1 className="font-syne text-3xl font-bold text-white mb-1.5">Welcome back</h1>
      <p className="text-sm text-white/45 mb-7">Sign in to your admin dashboard</p>
 
      {error && (
        <div className="mb-4 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
          {error}
        </div>
      )}
 
      <div className="flex flex-col gap-3.5 mb-3.5">
        <Input
          type="email"
          placeholder="Admin email address"
          value={email}
          icon="✉"
          onChange={(e) => onEmailChange(e.target.value)}
          onKeyDown={onKey}
          autoComplete="email"
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          icon="🔒"
          onChange={(e) => onPasswordChange(e.target.value)}
          onKeyDown={onKey}
          autoComplete="current-password"
        />
      </div>
 
      <a href="/forgot-password" className="block text-right text-xs text-[#5aabff] hover:text-[#89c4ff] mb-6 transition-colors">
        Forgot your password?
      </a>
 
      <Button fullWidth loading={loading} onClick={onLogin}>
        Sign In
      </Button>
 
      <Divider />
 
      <Button variant="ghost" fullWidth>
        Single Sign-On (SSO)
      </Button>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5 mb-9">
      <div className="w-9 h-9 rounded-[9px]  flex items-center justify-center shrink-0">
        <img src={dsucceedlearners1} alt="d succeed Learners" />
      </div>
      <span className="font-syne text-[15px] font-semibold text-white tracking-wide">
        Succeed<span className="text-[#5aabff]">Admin</span>
      </span>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-2.5 my-5">
      <span className="flex-1 h-px bg-white/8" />
      <span className="text-xs text-white/25">or continue with</span>
      <span className="flex-1 h-px bg-white/8" />
    </div>
  );
}
