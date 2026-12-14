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

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      await axios.post(`${getApiBackend()}/signup`, {
        name,
        username,
        email,
        password,
      });
      setSuccessMessage("Account created. Redirecting to login…");
      window.localStorage.removeItem(TOKEN_KEY);
      setTimeout(() => router.push("/login"), 700);
    } catch (err) {
      setError(readErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create an account"
      description="Create an account to start or join a shared room."
      footer={
        <>
          Already have an account? <Link href="/login">Sign in</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={onSubmit}>
        <Field name="name">
          <FieldLabel>Full name</FieldLabel>
          <Input
            value={name}
            onValueChange={setName}
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </Field>
        <Field name="username">
          <FieldLabel>Username</FieldLabel>
          <Input
            value={username}
            onValueChange={setUsername}
            placeholder="Choose a username"
            autoComplete="username"
            minLength={3}
            maxLength={10}
            required
          />
        </Field>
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
          <PasswordInput
            value={password}
            onValueChange={setPassword}
            autoComplete="new-password"
            required
          >
            <PasswordInputControl placeholder="Create a password" />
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
        {successMessage && (
          <p className="auth-success" role="status">
            {successMessage}
          </p>
        )}
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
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
    : "Unable to create an account. Check your connection and try again.";
}
