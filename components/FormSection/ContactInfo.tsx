"use client";

import { Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import FormSection from "./FormSection";
import { Control, Controller } from "react-hook-form";

type Props = {
  control: Control<any>;
};

export default function ContactSection({ control }: Props) {
  return (
    <FormSection
      icon={<Phone className="h-5 w-5 text-primary" />}
      title="Contact Information"
      description="How can tenants reach you?"
    >
      {/* Name */}
      <Controller
        name="contact.name"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            placeholder="Your Name"
          />
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Phone */}
        <Controller
          name="contact.phone"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Contact Number"
            />
          )}
        />

        {/* Email */}
        <Controller
          name="contact.email"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="email"
              placeholder="Email Address"
            />
          )}
        />
      </div>
    </FormSection>
  );
}
