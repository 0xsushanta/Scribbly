"use client";

import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/Button";
import { TOKEN_KEY, getApiBackend } from "@/config";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@ui-sdk/react/password-input";
import axios from "axios";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(`${getApiBackend()}/signin`, {
        email,
        password,
      });
      const token = response.data.token as string | undefined;
      if (!token) {
        setError("Sign in succeeded but no token was returned.");
        return;
      }
      window.localStorage.setItem(TOKEN_KEY, token);
      router.push("/canvas");
    } catch (err) {
      setError(readErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to create or join a room."
      footer={
        <>
          New to Scribbly? <Link href="/signup">Create an account</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={onSubmit}>
        <Field name="email">
          <FieldLabel>Email address</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={setEmail}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </Field>
        <Field name="password">
          <FieldLabel>Password</FieldLabel>
          <PasswordInput value={password} onValueChange={setPassword} required>
            <PasswordInputControl placeholder="Enter your password" />
            <PasswordInputToggle aria-label="Show password">
              {(state) =>
                state.visible ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )
              }
            </PasswordInputToggle>
          </PasswordInput>
        </Field>
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </form>
    </AuthShell>
  );
}

function readErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error))
    return (
      (error.response?.data as { msg?: string; message?: string } | undefined)
        ?.msg ??
      (error.response?.data as { msg?: string; message?: string } | undefined)
        ?.message ??
      error.message
    );
  return error instanceof Error
    ? error.message
    : "Unable to sign in. Check your connection and try again.";
}
