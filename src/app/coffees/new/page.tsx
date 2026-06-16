"use client";

import { useRouter } from "next/navigation";
import { Button, Container, Group, Stack, Title } from "@mantine/core";
import { supabaseBrowser } from "@/lib/supabase-browser";
import CoffeeForm, { CoffeeFormValues } from "@/components/CoffeeForm";

export default function NewCoffeePage() {
  const router = useRouter();

  const handleSave = async (coffee: CoffeeFormValues) => {
    const {
      data: { user },
    } = await supabaseBrowser.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabaseBrowser.from("coffees").insert({
      user_id: user.id,
      name: coffee.name || null,
      roaster: coffee.roaster || null,
      origin: coffee.origin.length > 0 ? coffee.origin : null,
      process: coffee.process || null,
      roast_date: coffee.roastDate,
      purchase_date: coffee.purchaseDate,
      rating: coffee.rating === "" ? null : Number(coffee.rating),
      notes: coffee.notes || null,
    });

    if (error) {
      console.error(error);
      alert(error.message);
      throw error;
    }

    router.push("/coffees");
  };

  return (
    <Container size="sm" py="xl">
      <Stack gap="lg">
        <Group justify="space-between">
          <Title>Add coffee</Title>
          <Button variant="subtle" color="gray" onClick={() => router.back()}>
            Back
          </Button>
        </Group>

        <CoffeeForm
          onSave={handleSave}
        />
      </Stack>
    </Container>
  );
}
