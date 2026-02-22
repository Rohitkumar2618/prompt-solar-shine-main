import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import logoIcon from "@/assets/logo-icon.png";

const Login = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Admin login requires backend setup.", description: "Enable Lovable Cloud to connect a database." });
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img src={logoIcon} alt="Prompt" className="w-14 h-14 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-primary">Admin Login</h1>
          <p className="text-muted-foreground text-sm mt-1">Access the Prompt Solar dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-ring outline-none transition"
              placeholder="admin@promptsolar.in"
              maxLength={255}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-ring outline-none transition"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-3.5 rounded-lg font-bold hover:bg-lime-light transition-colors"
          >
            <Lock className="w-4 h-4" />
            Sign In
          </button>
        </form>

        <Link
          to="/"
          className="flex items-center gap-1 justify-center text-sm text-muted-foreground mt-6 hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default Login;
