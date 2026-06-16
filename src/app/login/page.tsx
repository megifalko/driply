"use client";

import { Button, Container, Paper, Stack, Text, Title } from "@mantine/core";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    const supabase = supabaseBrowser;

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/coffees",
      },
    });
  };

  return (
    <Container size="xs" py={100}>
      <Paper withBorder p="xl" radius="lg">
        <Stack>
          <Title order={2}>Welcome to Driply ☕</Title>
          <Text c="dimmed">Sign in to save your coffees and recipes.</Text>

          <Button color="coffee" onClick={handleGoogleLogin}>
            Continue with Google
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}