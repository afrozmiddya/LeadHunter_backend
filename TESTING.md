# Signup smoke test

Use a disposable Supabase project. Running this test may create a user and send
a confirmation email. It uses separate test settings and never falls back to
the application's Supabase variables.

Provide TEST_SUPABASE_URL, TEST_SUPABASE_ANON_KEY, TEST_EMAIL and TEST_PASSWORD
in the environment or an untracked .env file. Use only a test inbox and a
unique test password. After npm ci, run:

```sh
npx ts-node --project tsconfig.json test-auth.ts
```

A successful request does not prove the email was delivered or confirmed.
