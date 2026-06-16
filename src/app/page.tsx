import { supabase } from "@/lib/supabase";
import {
  Badge,
  Button,
  Card,
  Container,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";

async function getCoffees() {
  const { data, error } = await supabase
    .from("coffees")
    .select("*")
    .order("created_at", { ascending: false });

  return { data, error };
}

export default async function Home() {
  const { data, error } = await getCoffees();

  return (
    <Container size="sm" py="xl">
      <Stack gap="lg">
        <Group justify="space-between" align="flex-start">
          <div>
            <Title order={1}>Driply</Title>
            <Text c="dimmed" mt="xs">
              Next.js + Mantine + Supabase + Gemini
            </Text>
          </div>

          <Badge color="coffee" variant="light">
            setup test
          </Badge>
        </Group>

        <Card withBorder radius="lg" p="lg">
          <Title order={3}>Supabase test</Title>

          {error ? (
            <Text c="red" mt="sm">
              {error.message}
            </Text>
          ) : (
            <Stack mt="md">
              {data?.map((coffee) => (
                <Card key={coffee.id} withBorder radius="md">
                  <Group justify="space-between">
                    <div>
                      <Text fw={700}>{coffee.name}</Text>
                      <Text size="sm" c="dimmed">
                        {coffee.roaster}
                      </Text>
                    </div>

                    <Badge color="coffee">{coffee.rating}/5</Badge>
                  </Group>

                  {coffee.notes && (
                    <Text size="sm" mt="xs">
                      {coffee.notes}
                    </Text>
                  )}
                </Card>
              ))}
            </Stack>
          )}
        </Card>

        <Card withBorder radius="lg" p="lg">
          <Title order={3}>Gemini test</Title>
          <Text size="sm" c="dimmed" mt="xs">
            Otwórz endpoint:
          </Text>

          <Button component="a" href="/api/test-gemini" target="_blank" mt="md">
            Test Gemini API
          </Button>
        </Card>
      </Stack>
    </Container>
  );
}