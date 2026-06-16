"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Container, Group, Loader, Stack, Title } from "@mantine/core";
import { supabaseBrowser } from "@/lib/supabase-browser";
import CoffeeForm, { CoffeeFormValues } from "@/components/CoffeeForm";

export default function EditCoffeePage() {
  const router = useRouter();
  const params = useParams();

  const coffeeId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<CoffeeFormValues | null>(null);

  useEffect(() => {
    async function loadCoffee() {
      const { data, error } = await supabaseBrowser
        .from("coffees")
        .select("*")
        .eq("id", coffeeId)
        .single();

      if (error) {
        console.error(error);
        return;
      }

      setInitialValues({
        name: data.name ?? "",
        roaster: data.roaster ?? "",
        origin: data.origin ?? [],
        process: data.process ?? "",
        roastDate: data.roast_date ?? null,
        purchaseDate: data.purchase_date ?? null,
        rating: data.rating ?? "",
        notes: data.notes ?? "",
      });
      setLoading(false);
    }

    loadCoffee();
  }, [coffeeId]);

  const handleSave = async (coffee: CoffeeFormValues) => {
    const {
      data: { user },
    } = await supabaseBrowser.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabaseBrowser
      .from("coffees")
      .update({
        name: coffee.name || null,
        roaster: coffee.roaster || null,
        origin: coffee.origin.length > 0 ? coffee.origin : null,
        process: coffee.process || null,
        roast_date: coffee.roastDate,
        purchase_date: coffee.purchaseDate,
        rating: coffee.rating === "" ? null : Number(coffee.rating),
        notes: coffee.notes || null,
      })
      .eq("id", coffeeId);

    if (error) {
      console.error(error);
      alert(error.message);
      throw error;
    }

    router.push("/coffees");
  };

  if (loading || !initialValues) {
    return (
      <Group justify="center" py="xl">
        <Loader color="coffee" />
      </Group>
    );
  }

  return (
    <Container size="sm" py="xl">
      <Stack gap="lg">
        <Group justify="space-between">
          <Title>Edit coffee</Title>
          <Button variant="subtle" color="gray" onClick={() => router.back()}>
            Back
          </Button>
        </Group>

        <CoffeeForm
          initialName={initialValues.name}
          initialRoaster={initialValues.roaster}
          initialOrigin={initialValues.origin}
          initialProcess={initialValues.process}
          initialRoastDate={initialValues.roastDate}
          initialPurchaseDate={initialValues.purchaseDate}
          initialRating={initialValues.rating}
          initialNotes={initialValues.notes}
          onSave={handleSave}
        />
      </Stack>
    </Container>
  );
}
