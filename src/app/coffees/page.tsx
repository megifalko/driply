"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, Container, Group, Loader, Stack, Text, Title } from "@mantine/core";
import { supabaseBrowser } from "@/lib/supabase-browser";

type Coffee = {
  id: string;
  name: string;
  roaster: string | null;
  origin: string[] | null;
  process: string | null;
  roast_date: string | null;
  purchase_date: string | null;
  rating: number | null;
  notes: string | null;
};

export default function CoffeesPage() {
  const router = useRouter();
  const supabase = supabaseBrowser;

  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCoffees() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("coffees")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setCoffees(data ?? []);
      }

      setLoading(false);
    }

    loadCoffees();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const handleDelete = async (id: string) => {
    const confirmed = confirm("Are you sure you want to delete this coffee?");

    if (!confirmed) {
      return;
    }

    const { error } = await supabaseBrowser.from("coffees").delete().eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    setCoffees((prev) => prev.filter((coffee) => coffee.id !== id));
  };

  return (
    <Container size="sm" py="xl">
      <Stack gap="lg">
        <Group justify="space-between">
          <div>
            <Title>My Coffees</Title>
            <Text c="dimmed">Your personal coffee library.</Text>
          </div>

          <Group>
            <Button color="coffee" onClick={() => router.push("/coffees/new")}>
              Add coffee
            </Button>
            <Button variant="subtle" color="gray" onClick={handleLogout}>
              Logout
            </Button>
          </Group>
        </Group>

        {loading ? (
          <Group justify="center" py="xl">
            <Loader color="coffee" />
          </Group>
        ) : coffees.length === 0 ? (
          <Card withBorder radius="lg" p="xl">
            <Text fw={600}>No coffees yet</Text>
            <Text c="dimmed" mt="xs">
              Add your first coffee to start building your library.
            </Text>
          </Card>
        ) : (
          <Stack>
            {coffees.map((coffee) => (
              <Card key={coffee.id} withBorder radius="lg" p="lg">
                <Group justify="space-between" align="flex-start">
                  <div>
                    <Text fw={700}>{coffee.name}</Text>
                    <Text size="sm" c="dimmed">
                      {coffee.roaster || "Unknown roaster"}
                    </Text>

                    <Group gap="xs" mt="sm">
                      {coffee.origin?.map((country) => (
                        <Badge key={country} variant="light" color="coffee">
                          {country}
                        </Badge>
                      ))}
                    </Group>

                    <Group gap="xs" mt="sm">
                      {coffee.process && (
                        <Text variant="light" color="coffee">
                          {coffee.process}
                        </Text>
                      )}
                    </Group>

                    {coffee.roast_date && (
                      <Text size="sm" mt="sm">
                        Roast date: {coffee.roast_date}
                      </Text>
                    )}

                    {coffee.notes && (
                      <Text size="sm" mt="sm">
                        {coffee.notes}
                      </Text>
                    )}
                  </div>

                  {coffee.rating && <Badge color="coffee">{coffee.rating}/10</Badge>}
                </Group>
                <Group mt="md">
                  <Button
                    size="xs"
                    variant="light"
                    color="coffee"
                    onClick={() => router.push(`/coffees/${coffee.id}/edit`)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="xs"
                    variant="light"
                    color="red"
                    onClick={() => handleDelete(coffee.id)}
                  >
                    Delete
                  </Button>
                </Group>
              </Card>
            ))}
          </Stack>
        )}
      </Stack>
    </Container>
  );
}
