"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Card,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { useAuth } from "@/lib/auth-context";

function useRedirect() {
  const params = useSearchParams();
  return params.get("redirect") || "/profile";
}

export function LoginForm() {
  const router = useRouter();
  const redirect = useRedirect();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Введите почту и пароль.");
      return;
    }
    const result = login(email.trim(), password);
    if (result.ok) router.push(redirect);
    else setError(result.error ?? "Не удалось войти.");
  }

  return (
    <AuthShell title="Вход" subtitle="Рады видеть вас снова">
      <Form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <TextField value={email} onChange={setEmail} type="email" isRequired>
          <Label>Электронная почта</Label>
          <Input placeholder="you@example.com" autoComplete="email" />
        </TextField>
        <TextField
          value={password}
          onChange={setPassword}
          type="password"
          isRequired
        >
          <Label>Пароль</Label>
          <Input placeholder="••••••••" autoComplete="current-password" />
        </TextField>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Войти
        </Button>
      </Form>

      <p className="mt-4 text-center text-sm text-zinc-500">
        Нет аккаунта?{" "}
        <Link
          href={`/register?redirect=${encodeURIComponent(redirect)}`}
          className="font-medium text-emerald-600 hover:underline"
        >
          Зарегистрироваться
        </Link>
      </p>
    </AuthShell>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const redirect = useRedirect();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      setError("Заполните все поля.");
      return;
    }
    if (password.length < 4) {
      setError("Пароль должен быть не короче 4 символов.");
      return;
    }
    const result = register({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
    });
    if (result.ok) router.push(redirect);
    else setError(result.error ?? "Не удалось зарегистрироваться.");
  }

  return (
    <AuthShell title="Регистрация" subtitle="Создайте аккаунт за минуту">
      <Form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <TextField value={name} onChange={setName} isRequired>
          <Label>Имя</Label>
          <Input placeholder="Иван Иванов" autoComplete="name" />
        </TextField>
        <TextField value={email} onChange={setEmail} type="email" isRequired>
          <Label>Электронная почта</Label>
          <Input placeholder="you@example.com" autoComplete="email" />
        </TextField>
        <TextField value={phone} onChange={setPhone} type="tel" isRequired>
          <Label>Телефон</Label>
          <Input placeholder="+992 00 000 00 00" autoComplete="tel" />
        </TextField>
        <TextField
          value={password}
          onChange={setPassword}
          type="password"
          isRequired
        >
          <Label>Пароль</Label>
          <Input placeholder="••••••••" autoComplete="new-password" />
        </TextField>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Зарегистрироваться
        </Button>
      </Form>

      <p className="mt-4 text-center text-sm text-zinc-500">
        Уже есть аккаунт?{" "}
        <Link
          href={`/login?redirect=${encodeURIComponent(redirect)}`}
          className="font-medium text-emerald-600 hover:underline"
        >
          Войти
        </Link>
      </p>
    </AuthShell>
  );
}

function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="mb-6 text-center">
        <div className="text-4xl">🥬</div>
        <h1 className="mt-2 text-2xl font-bold text-zinc-900">{title}</h1>
        <p className="text-sm text-zinc-500">{subtitle}</p>
      </div>
      <Card>
        <Card.Content className="p-6">{children}</Card.Content>
      </Card>
    </div>
  );
}
