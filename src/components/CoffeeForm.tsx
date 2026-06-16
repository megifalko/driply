import { useState } from "react";
import {
  Button,
  Paper,
  Stack,
  TagsInput,
  Textarea,
  TextInput,
  NumberInput,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";

export interface CoffeeFormValues {
  name: string;
  roaster: string;
  origin: string[];
  process: string;
  roastDate: string | null;
  purchaseDate: string | null;
  rating: number | string | null;
  notes: string;
}

interface CoffeeFormProps {
  initialName?: string;
  initialRoaster?: string;
  initialOrigin?: string[];
  initialProcess?: string;
  initialRoastDate?: string | null;
  initialPurchaseDate?: string | null;
  initialRating?: number | string | null;
  initialNotes?: string;
  onSave: (values: CoffeeFormValues) => Promise<void>;
  ratingPlaceholder?: string;
}

export default function CoffeeForm({
  initialName = "",
  initialRoaster = "",
  initialOrigin = [],
  initialProcess = "",
  initialRoastDate = null,
  initialPurchaseDate = null,
  initialRating = "",
  initialNotes = "",
  onSave
}: CoffeeFormProps) {
  const [name, setName] = useState(initialName);
  const [roaster, setRoaster] = useState(initialRoaster);
  const [origin, setOrigin] = useState<string[]>(initialOrigin);
  const [process, setProcess] = useState(initialProcess);
  const [roastDate, setRoastDate] = useState<string | null>(initialRoastDate);
  const [purchaseDate, setPurchaseDate] = useState<string | null>(initialPurchaseDate);
  const [rating, setRating] = useState<number | string | null>(initialRating);
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave({
        name: name.trim(),
        roaster: roaster.trim(),
        origin,
        process: process.trim(),
        roastDate,
        purchaseDate,
        rating,
        notes: notes.trim(),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper withBorder radius="lg" p="lg">
      <Stack>
        <TextInput
          label="Coffee name"
          placeholder="e.g. Peach Please"
          value={name}
          onChange={(event) => setName(event.currentTarget.value)}
          required
        />

        <TextInput
          label="Roaster"
          placeholder="e.g. Hard Beans"
          value={roaster}
          onChange={(event) => setRoaster(event.currentTarget.value)}
        />

        <TagsInput
          label="Origin"
          placeholder="Add countries, e.g. Colombia, Kenya"
          value={origin}
          onChange={setOrigin}
          splitChars={[","]}
          clearable
        />

        <TextInput
          label="Process"
          placeholder="e.g. Natural, Washed, Anaerobic"
          value={process}
          onChange={(event) => setProcess(event.currentTarget.value)}
        />

        <DateInput
          label="Roast date"
          placeholder="Pick roast date"
          value={roastDate}
          onChange={setRoastDate}
        />

        <DateInput
          label="Purchase date"
          placeholder="Pick purchase date"
          value={purchaseDate}
          onChange={setPurchaseDate}
        />

        <NumberInput
          label="Rating"
          placeholder="1-10"
          min={1}
          max={10}
          value={rating ?? undefined}
          onChange={(value) => {
            if (value === null || value === undefined) {
              setRating(null);
            } else if (typeof value === "bigint") {
              setRating(Number(value));
            } else {
              setRating(value);
            }
          }}
        />

        <Textarea
          label="Notes"
          placeholder="Personal notes about this coffee"
          value={notes}
          onChange={(event) => setNotes(event.currentTarget.value)}
          minRows={4}
        />

        <Button
          color="coffee"
          onClick={handleSave}
          loading={saving}
          disabled={!name.trim() || saving}
        >
          Save coffee
        </Button>
      </Stack>
    </Paper>
  );
}
